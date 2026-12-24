import React, { useState, useMemo, useEffect, useRef } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, LineChart, Line, CartesianGrid, ReferenceLine } from "recharts";
import { AlertCircle, ExternalLink, MoreHorizontal, FileDown, Pause, ArrowLeft, PanelRightClose, PanelRightOpen, PanelLeftClose, PanelLeftOpen, Braces, FlaskConical, Copy, Globe, Building2, GripVertical, Play, Sigma, ClipboardPlus, LogIn, NotebookText, LayoutGrid, Layers, Percent, Scissors, Hash, CalendarClock, MapPin, ArrowDownWideNarrow, ListX, Code, Shield, BadgeCheck, FilePen, Newspaper, ReceiptText, Eye, Zap, Scale, Workflow, MessageSquare, ListOrdered, Gauge, MessagesSquare, CalendarDays, Users, Inbox, Activity, ClipboardList, Home, LayoutDashboard, TrendingUp, Landmark, FileBarChart, FileSpreadsheet, CalendarCheck, CalendarPlus, ShieldCheck, Headphones, Bot, FileSearch, Banknote, UserRound, ScrollText, Database, CircleCheck, Pill, ClipboardCheck, Trash2, FileUp, Pencil, Lock, Upload, FileText, ChevronRight, ChevronDown, Check, CheckCircle2, AlertTriangle, X, Search, Sparkles, Send, Clock, Link2, Loader2, Info, Receipt, BarChart3, Circle, PanelLeft, Bell, Mic, BookOpen, Settings, HelpCircle, Download, Plus, ThumbsUp, ThumbsDown, ZoomIn, ZoomOut, ArrowUp, ArrowRight, SkipForward, ListChecks, SlidersHorizontal, ListFilter, ChevronUp, ChevronLeft, Printer, Maximize2, History, UserPlus, TrendingDown, Ban, ArrowLeftRight, CircleHelp, Calendar, RefreshCw, Share2, ArrowDown, ShieldPlus, Lightbulb, Wrench } from "lucide-react";
import * as XLSX from "xlsx";

/* ============================================================
   ATI DEMO, Mock B: Contract management and underpayment engine
   All data is fictional. Payers, patients and amounts are synthetic.
   ============================================================ */

const CONTRACT_TEXT = "PROVIDER PARTICIPATION AGREEMENT\n\nCascadia Mutual Health (\"Payer\") and Ridgeline Physical Therapy Group (\"Provider\")\n\nEffective Date: January 1, 2025\nTerm: through December 31, 2027\n\n1. PARTIES AND FACILITIES\n1.1 This Agreement covers outpatient physical therapy services rendered at Provider facilities in Hartford CT, Stamford CT, Springfield MA, and Worcester MA.\n1.2 Payer entities covered by this Agreement are Cascadia Commercial and Cascadia Medicare Advantage.\n\n4. COMPENSATION\n4.1 Choice PPO (Cascadia Commercial). Provider shall be paid 78% of the Cascadia Outpatient Therapy Fee Schedule (Exhibit B) per unit of service, at all Provider facilities in CT and MA.\n4.2 Select HMO (Cascadia Commercial). Provider shall be paid a flat rate of $64.00 per visit, regardless of units billed, up to four units per visit. This rate applies at Provider facilities in CT only.\n4.3 Annual Escalator. On January 1 of each year beginning January 1, 2026, the rates in Sections 4.1 and 4.2 shall increase by 2.5%.\n4.4 Senior Plus (Cascadia Medicare Advantage). Provider shall be paid 95% of the current Medicare Physician Fee Schedule (Exhibit C) per unit of service, at all Provider facilities in CT and MA. Section 4.3 does not apply to Senior Plus.\n\n5. LICENSE AND STATE REQUIREMENTS\n5.1 Services furnished by a physical therapist assistant (PTA) and billed with modifier CQ shall be paid at 85% of the applicable rate.\n5.2 In Massachusetts, every claim line must identify the supervising licensed physical therapist as rendering provider. Lines without this identifier are not payable.\n\n6. UTILIZATION\n6.1 Select HMO members are covered for 30 visits per plan year. Authorization is required beginning with visit 13.\n\n9. DISPUTES\n9.1 Provider may dispute any payment that differs from the rates in this Agreement.\n9.2 Payment disputes must be submitted in writing within 180 days of the remittance date.\n\nEXHIBIT B. CASCADIA OUTPATIENT THERAPY FEE SCHEDULE (2025)\nCPT 97110 Therapeutic exercise, per 15 minutes: $42.00\nCPT 97140 Manual therapy, per 15 minutes: $39.50\nCPT 97530 Therapeutic activities, per 15 minutes: $48.00\nCPT 97112 Neuromuscular re-education, per 15 minutes: $46.00\nCPT 97161 Physical therapy evaluation, low complexity: $138.00\n\nEXHIBIT C. MEDICARE PHYSICIAN FEE SCHEDULE REFERENCE (national amounts)\nCPT 97110: $29.50\nCPT 97140: $27.80\nCPT 97530: $34.10\nCPT 97112: $33.40\nCPT 97161: $98.20";
const SAMPLE_PDF_NW = "JVBERi0xLjQKJZOMi54gUmVwb3J0TGFiIEdlbmVyYXRlZCBQREYgZG9jdW1lbnQgKG9wZW5zb3VyY2UpCjEgMCBvYmoKPDwKL0YxIDIgMCBSIC9GMiAzIDAgUiAvRjMgNCAwIFIKPj4KZW5kb2JqCjIgMCBvYmoKPDwKL0Jhc2VGb250IC9IZWx2ZXRpY2EgL0VuY29kaW5nIC9XaW5BbnNpRW5jb2RpbmcgL05hbWUgL0YxIC9TdWJ0eXBlIC9UeXBlMSAvVHlwZSAvRm9udAo+PgplbmRvYmoKMyAwIG9iago8PAovQmFzZUZvbnQgL1RpbWVzLUJvbGQgL0VuY29kaW5nIC9XaW5BbnNpRW5jb2RpbmcgL05hbWUgL0YyIC9TdWJ0eXBlIC9UeXBlMSAvVHlwZSAvRm9udAo+PgplbmRvYmoKNCAwIG9iago8PAovQmFzZUZvbnQgL1RpbWVzLVJvbWFuIC9FbmNvZGluZyAvV2luQW5zaUVuY29kaW5nIC9OYW1lIC9GMyAvU3VidHlwZSAvVHlwZTEgL1R5cGUgL0ZvbnQKPj4KZW5kb2JqCjUgMCBvYmoKPDwKL0NvbnRlbnRzIDEwIDAgUiAvTWVkaWFCb3ggWyAwIDAgNjEyIDc5MiBdIC9QYXJlbnQgOSAwIFIgL1Jlc291cmNlcyA8PAovRm9udCAxIDAgUiAvUHJvY1NldCBbIC9QREYgL1RleHQgL0ltYWdlQiAvSW1hZ2VDIC9JbWFnZUkgXQo+PiAvUm90YXRlIDAgL1RyYW5zIDw8Cgo+PiAKICAvVHlwZSAvUGFnZQo+PgplbmRvYmoKNiAwIG9iago8PAovQ29udGVudHMgMTEgMCBSIC9NZWRpYUJveCBbIDAgMCA2MTIgNzkyIF0gL1BhcmVudCA5IDAgUiAvUmVzb3VyY2VzIDw8Ci9Gb250IDEgMCBSIC9Qcm9jU2V0IFsgL1BERiAvVGV4dCAvSW1hZ2VCIC9JbWFnZUMgL0ltYWdlSSBdCj4+IC9Sb3RhdGUgMCAvVHJhbnMgPDwKCj4+IAogIC9UeXBlIC9QYWdlCj4+CmVuZG9iago3IDAgb2JqCjw8Ci9QYWdlTW9kZSAvVXNlTm9uZSAvUGFnZXMgOSAwIFIgL1R5cGUgL0NhdGFsb2cKPj4KZW5kb2JqCjggMCBvYmoKPDwKL0F1dGhvciAoXChhbm9ueW1vdXNcKSkgL0NyZWF0aW9uRGF0ZSAoRDoyMDI2MTExNzIyNTQ0NyswMCcwMCcpIC9DcmVhdG9yIChcKHVuc3BlY2lmaWVkXCkpIC9LZXl3b3JkcyAoKSAvTW9kRGF0ZSAoRDoyMDI2MTExNzIyNTQ0NyswMCcwMCcpIC9Qcm9kdWNlciAoUmVwb3J0TGFiIFBERiBMaWJyYXJ5IC0gXChvcGVuc291cmNlXCkpIAogIC9TdWJqZWN0IChcKHVuc3BlY2lmaWVkXCkpIC9UaXRsZSAoXChhbm9ueW1vdXNcKSkgL1RyYXBwZWQgL0ZhbHNlCj4+CmVuZG9iago5IDAgb2JqCjw8Ci9Db3VudCAyIC9LaWRzIFsgNSAwIFIgNiAwIFIgXSAvVHlwZSAvUGFnZXMKPj4KZW5kb2JqCjEwIDAgb2JqCjw8Ci9GaWx0ZXIgWyAvQVNDSUk4NURlY29kZSAvRmxhdGVEZWNvZGUgXSAvTGVuZ3RoIDExMTEKPj4Kc3RyZWFtCkdhdD1qP1o0W1cnWkp1JC40dHI5ODtHSiguRVNqbGsvQ05lL2NKW1E9YjM7I04ncGVnQUJIMklWczoySy0iWSY8Vl5kTDJeaWo3TnBZPVhkXUYiWk0/YzlXKjQrS1ApcSMqdGlLTDIxMCNtTEZLRzdfX3BUPEg/K2NDNUNTYHRXSTNDUyYvOFtUQnR0NFJGdFlHX2BuLStARWFLVjAzQy9IXDleWktLbUwrPmQpYCVJcVI1RCU/bCMlLiUzWWFwYmciaTYyVzgyRyc1KjJJWkxdKGw2QkMvYS9fU1VWXlo6OXEqOWMlL0A6a0soU3JuX1VRP3ImYEU/Vmk9Oz1OSFZzQEQ3PGNkcyFkcWBAZGdLTENXPzNuWV1RLksxYlhGTjpuTVg+MihWb2ljQyg5JGRIO1JgT2pVZjJWMl0hVkBrYkknaUNgWTBSLCoyXnNMXCsiVEFlM01qam9rO3UuXyZMLyU9Tm89YC9YUk80aDwlZkg9bm5TaDI8cTRXTmxOMS1MLFplSFNgOCtPRTklXnAhQSd1P19mR1xkOUdVUkIhKTtwI2olWEg3NU8+RjxgZ3M1cCFKL2ZyZkpAKSwsNStRMEs5L1dTX15SRkNlXj1XXnIrXm1kWlZqKGwpLWVRITFwQ24+QSIpMltXaW45XSNFZHMkYlEnL047ck5aXVUoRmlnUStcY0dadDpcTkU8WU4hQ1I0JUhrL1FVTjAqPCw5MyJWJGU/TEBlNl8hUTBWTUFEW1E0QmpIN1dXckVXbkwqRF5wWi1JN0dzJCZRNVciLlg7QiFMZV9jJ0M2KzQ2RVs0OXUkJjgiOmU7VyRNQEpBb0wtRyYjKElrOEw8YyxcQmJpYzFFVXJlIy9MSytQN0ZOMyc0ImRxOUdEK1hbRk80OCFpOCIjPzdYZSdkJ2E5PUIqcWFRKVgzPWlWK25eKDA9WmhOJiI+SjcuRixMLD0zKGczWW9nOyYxZSg7V3IqWmY6aXQ6ZFVfImtNaztpcUFjSGkia08zZ3RpVyplaTZZcDRWO3JFbCk1a29ldG9tSzhwTj9fcjhkK2xza2s/LUY8TmY5cCtbVlphdTNtaEM3RmhdaTFgXUkvajREZiUlWUpnTVFqP1IrT0UuUiNBM1MuQkJqNmhmOztOYGNxN0cjPUVqb3JnPlpqZF5FWENVZEZOIy87ZGM/SD11Q1VXZDdXKElIN2dPOGEqXVdgTl47PjVnZnIrPSVVIWlVU0E0YCRPMVBsY2dHQmVULGc0PkdfJ100Zyw+cCg/N1BJWzdsTUpfVHM8Lm9RI09jcERoWEUtJ0s/QVhJU3NXaDNFUHRLVCpLXlBIWUxqMkNFY10nXyplYjwmNGMmc01tRTo6PjxJdGNsX1dIdCx0JztIWWlqbiwmOFJVTlM0UGRjRC0vTTgpQ0FcLVxJNElQSz9sX1AoZD1RMTwsS1FqVyFvIjg5Q2xEcWFgdUhHSnVgaFBcXCdtfj5lbmRzdHJlYW0KZW5kb2JqCjExIDAgb2JqCjw8Ci9GaWx0ZXIgWyAvQVNDSUk4NURlY29kZSAvRmxhdGVEZWNvZGUgXSAvTGVuZ3RoIDUwOQo+PgpzdHJlYW0KR2F0VW8/I1MxRydTYylSLylDWXEyP1kwTj9WUG4hNilJWTYyUkpiTUJmRWpnVUlQJi1ObWhrRipdSzxgNXBEKy05PjNBSDUwbWBSMTtVQVZcbTpXO1EsKV4kIWRQPyRUWUxqVmhCPEpwbWg3YSk6MUhcdWE+VmVBZ1hZckpNKjQ9KFA5UGgyOkBXZC1NMnNHRlAjIiRbWC8zVktfLnBYcTJdbkJlXChFNiJaR2w0TWtAQ2d1aC1PRFNJIlFaYCxedXR1OlMhNS1lRE1fKSM+bXUjNDZpaXNBcDpHWSosMyE1TSo1WF1QcW88LGQnLFxeYW4lZjEpI1FKZTllJWlkJyJKUThmJUhYIVVFb1ZjWzhbVS0tMEJJN2Ela2guJE1hVTZKXF04JVhENSdDVlhvJyFVRWRldTdiZF0tVS1sXEZwSWxLSjplI0hSO1tDSSQjOFApbk5JUUJmLnJLSzhbWiwqXTlMSkQlYzxIXFM8RUZTWGY6Y1c0V0I0OS4sLERpazdgZl1baSdVUFAtXWIiOUxUSltJXyU0XFkmaXV0ZyctaUFUR00iSTZOQXBIYGMscilWN0RqVytvPV9wJ0gxQ29eZmQnanVqUk5dRUFyXGl1SWYtViknXihMWWFmN0pQM05lZFRQcmZxKF8sJmBGXlVbZUQhdGBAM3Fafj5lbmRzdHJlYW0KZW5kb2JqCnhyZWYKMCAxMgowMDAwMDAwMDAwIDY1NTM1IGYgCjAwMDAwMDAwNjEgMDAwMDAgbiAKMDAwMDAwMDExMiAwMDAwMCBuIAowMDAwMDAwMjE5IDAwMDAwIG4gCjAwMDAwMDAzMjcgMDAwMDAgbiAKMDAwMDAwMDQzNiAwMDAwMCBuIAowMDAwMDAwNjMwIDAwMDAwIG4gCjAwMDAwMDA4MjQgMDAwMDAgbiAKMDAwMDAwMDg5MiAwMDAwMCBuIAowMDAwMDAxMTcyIDAwMDAwIG4gCjAwMDAwMDEyMzcgMDAwMDAgbiAKMDAwMDAwMjQ0MCAwMDAwMCBuIAp0cmFpbGVyCjw8Ci9JRCAKWzwyYWY5YTdjYWZhZDc4M2NjMzkxMTRhYzRjODIyMDQwZj48MmFmOWE3Y2FmYWQ3ODNjYzM5MTE0YWM0YzgyMjA0MGY+XQolIFJlcG9ydExhYiBnZW5lcmF0ZWQgUERGIGRvY3VtZW50IC0tIGRpZ2VzdCAob3BlbnNvdXJjZSkKCi9JbmZvIDggMCBSCi9Sb290IDcgMCBSCi9TaXplIDEyCj4+CnN0YXJ0eHJlZgozMDQwCiUlRU9GCg==";
const SAMPLE_PDF_HB = "JVBERi0xLjQKJZOMi54gUmVwb3J0TGFiIEdlbmVyYXRlZCBQREYgZG9jdW1lbnQgKG9wZW5zb3VyY2UpCjEgMCBvYmoKPDwKL0YxIDIgMCBSIC9GMiAzIDAgUiAvRjMgNCAwIFIKPj4KZW5kb2JqCjIgMCBvYmoKPDwKL0Jhc2VGb250IC9IZWx2ZXRpY2EgL0VuY29kaW5nIC9XaW5BbnNpRW5jb2RpbmcgL05hbWUgL0YxIC9TdWJ0eXBlIC9UeXBlMSAvVHlwZSAvRm9udAo+PgplbmRvYmoKMyAwIG9iago8PAovQmFzZUZvbnQgL1RpbWVzLUJvbGQgL0VuY29kaW5nIC9XaW5BbnNpRW5jb2RpbmcgL05hbWUgL0YyIC9TdWJ0eXBlIC9UeXBlMSAvVHlwZSAvRm9udAo+PgplbmRvYmoKNCAwIG9iago8PAovQmFzZUZvbnQgL1RpbWVzLVJvbWFuIC9FbmNvZGluZyAvV2luQW5zaUVuY29kaW5nIC9OYW1lIC9GMyAvU3VidHlwZSAvVHlwZTEgL1R5cGUgL0ZvbnQKPj4KZW5kb2JqCjUgMCBvYmoKPDwKL0NvbnRlbnRzIDEwIDAgUiAvTWVkaWFCb3ggWyAwIDAgNjEyIDc5MiBdIC9QYXJlbnQgOSAwIFIgL1Jlc291cmNlcyA8PAovRm9udCAxIDAgUiAvUHJvY1NldCBbIC9QREYgL1RleHQgL0ltYWdlQiAvSW1hZ2VDIC9JbWFnZUkgXQo+PiAvUm90YXRlIDAgL1RyYW5zIDw8Cgo+PiAKICAvVHlwZSAvUGFnZQo+PgplbmRvYmoKNiAwIG9iago8PAovQ29udGVudHMgMTEgMCBSIC9NZWRpYUJveCBbIDAgMCA2MTIgNzkyIF0gL1BhcmVudCA5IDAgUiAvUmVzb3VyY2VzIDw8Ci9Gb250IDEgMCBSIC9Qcm9jU2V0IFsgL1BERiAvVGV4dCAvSW1hZ2VCIC9JbWFnZUMgL0ltYWdlSSBdCj4+IC9Sb3RhdGUgMCAvVHJhbnMgPDwKCj4+IAogIC9UeXBlIC9QYWdlCj4+CmVuZG9iago3IDAgb2JqCjw8Ci9QYWdlTW9kZSAvVXNlTm9uZSAvUGFnZXMgOSAwIFIgL1R5cGUgL0NhdGFsb2cKPj4KZW5kb2JqCjggMCBvYmoKPDwKL0F1dGhvciAoXChhbm9ueW1vdXNcKSkgL0NyZWF0aW9uRGF0ZSAoRDoyMDI2MTExNzIxNTkxNyswMCcwMCcpIC9DcmVhdG9yIChcKHVuc3BlY2lmaWVkXCkpIC9LZXl3b3JkcyAoKSAvTW9kRGF0ZSAoRDoyMDI2MTExNzIxNTkxNyswMCcwMCcpIC9Qcm9kdWNlciAoUmVwb3J0TGFiIFBERiBMaWJyYXJ5IC0gXChvcGVuc291cmNlXCkpIAogIC9TdWJqZWN0IChcKHVuc3BlY2lmaWVkXCkpIC9UaXRsZSAoXChhbm9ueW1vdXNcKSkgL1RyYXBwZWQgL0ZhbHNlCj4+CmVuZG9iago5IDAgb2JqCjw8Ci9Db3VudCAyIC9LaWRzIFsgNSAwIFIgNiAwIFIgXSAvVHlwZSAvUGFnZXMKPj4KZW5kb2JqCjEwIDAgb2JqCjw8Ci9GaWx0ZXIgWyAvQVNDSUk4NURlY29kZSAvRmxhdGVEZWNvZGUgXSAvTGVuZ3RoIDEwNTIKPj4Kc3RyZWFtCkdhdD0pPkU+NzUnUmxaXW5Zb0VfbCJcRF1nYlMrNSlxWyghLGEyIWU2V1xeK0oyO0VSLThkK3BxV21tQzlWdE5RQmRaNGs1altQImskcyxQPyooZVIoJT9GKV5dJVlMMCUpPj1uK11HV09lYGUjMCVmNCprblYoJzk3dUtgViNSPVwwNSk4TldZP1laVy86cnVnKyc3QENQNVgsJGdHdG9hNW8oNShcOztQQGk7RENbbjJPKEZJT0QxaigmbVM+ZVdRJCs0PENDcVJcMjBodWQ4Xy4nQGsxNUNPJ3AoY01ERWJsX0g9X25dYG5JKWtuY1hnJ1Y5I2VVaGAxXjJIOCleVFRZY14tPDldRyguXGs/JFJrYTAhU1M3NEZNO10nKCcjbklmT1oxdUVHI1g2WHJcOlhKY0BrNUNlcFNPIVNgKWt1N2JTa2dOX0RGSjB1PzZDUi1EdCdAIVFLbyVJOlVoJnMqKDtUTTRiKC5Fa2lyVU42JmI3P2AkLGxGU14/a1RBJWM4LilkaltbN3VkQl1XXkFWSEg1K1Q+QXElJ103W05edVosMTw4YUgmQFI8bGJKQlNkVWdtKCYyWko5JHRIKEdnKz8vakNIJEw7L3NTRDc/Mz1CSlo7ZSdgYkBfNmpQVTZfMyswb2M9XDwySTg5RyZgM05uXlJrJTFaNzdbXmQmSjhrTChxTCU3LCNPQ1UmMTBMR2AkaTg/QXE4bVNJXEw1NmdfOTNJOCFeIUhILkhqKF1mPCgyP1JhZVN0QCQ7PExEYkVBUlwicCVePV5jKUc7Uk5rUHFtI2YwTlIzJD9NLEFqJUArPUo2aUg6OkxILmQzX0NYcDRIZlY5YlEvRHRBOiVpNGhFMk5QKSE8ckpbZFomXSJZcixbQzZmR24hUGFKbjpmS3ItdWdGbDptbT5FQSNRTyksNUxlJ0pWLGsoRWMpOU86b3UvPGZPVVtPZkUxXURiKEhdXC1zQEw5cCMmUXNXQEFqVGEqXjdeUUpMZEloKmZEL1hgVE4/NiZWPz8wMStXKjVAOjE6Tk1wbDFIL241dSldNko9TGkuOzJqPCxwbVxoYkpodWNiLXMnNEFUU0koSmNrNF1nM0YqcjQ7N2RoaDJGaUdaajkyK2tQci5RN0cvLS1LY2xbQGZTYCxuJ2krJ0AuP01rYj1NanI4TFVALkBWUyxCdV44RDw3PjIrPVkvZjcpSiozaXMwKT4lblhmXTBPLWEpS04qYGVZLXRaKzpnUHEubHVCVlBga1lWPFEyV2lsQmNDLTdfXT9PVXJpIkVaMjFqWGhBSkk0K0I5JWdwRy07SVJ1VTcuJVlnIUdXR0c4UWFbJ0l0O1JfQlVTJGlxLWdKYDI4MWRza15XN3EvIWUjalcyYDUwRm07KmZyI34+ZW5kc3RyZWFtCmVuZG9iagoxMSAwIG9iago8PAovRmlsdGVyIFsgL0FTQ0lJODVEZWNvZGUgL0ZsYXRlRGVjb2RlIF0gL0xlbmd0aCAzNzYKPj4Kc3RyZWFtCkdhdD1lYj4sci8mNFE/aE1TITlEK3UjRUFPK3BybyMuNz46LHJIKCtEQmBTaDstdTsmN0s6KT5LUmc6XzZvOzFjVVteTGYyU2xkaWVMaWJxSkUsZFA1VF1cTmFDZF4zJ0llNWkqO1orX3E/Wi02JWJtUlpwJTRfYE8zcjA3NGdWQ0I0VjFVQl8pXDlzKGxtKG1ka2g0X04wQSlJT0M9SDgtR3NATDZDLitfSlMiIik5ZXQpJGdCRSczXkhALGpEOlJUZ3I+UnFqRjJTWlEkYmhjYmhiLWx0IVZuMVA6a2NSIT8+PmswLlc5O20xJGNIMiFeWT0+XmlxTlZbakdJV1g/O01jRkokT3NrWyltVypWQVdAY1VGZkNXYDY6Ji48bG1BUmhdYVNsZlwiXTA5K2gqOUhoVkBmP2oobF4pMyEhQzpDPFwmO3FHYUslUCJEJkpGNixBImdpZTJhQUdUW0pBcCg6ZGxaQ0hIYz08IXA5XS5aR2Qrfj5lbmRzdHJlYW0KZW5kb2JqCnhyZWYKMCAxMgowMDAwMDAwMDAwIDY1NTM1IGYgCjAwMDAwMDAwNjEgMDAwMDAgbiAKMDAwMDAwMDExMiAwMDAwMCBuIAowMDAwMDAwMjE5IDAwMDAwIG4gCjAwMDAwMDAzMjcgMDAwMDAgbiAKMDAwMDAwMDQzNiAwMDAwMCBuIAowMDAwMDAwNjMwIDAwMDAwIG4gCjAwMDAwMDA4MjQgMDAwMDAgbiAKMDAwMDAwMDg5MiAwMDAwMCBuIAowMDAwMDAxMTcyIDAwMDAwIG4gCjAwMDAwMDEyMzcgMDAwMDAgbiAKMDAwMDAwMjM4MSAwMDAwMCBuIAp0cmFpbGVyCjw8Ci9JRCAKWzw2YmJiY2EwOTZlN2U5OWQ0NjgyMGY3YTMyMzNkZDA5MT48NmJiYmNhMDk2ZTdlOTlkNDY4MjBmN2EzMjMzZGQwOTE+XQolIFJlcG9ydExhYiBnZW5lcmF0ZWQgUERGIGRvY3VtZW50IC0tIGRpZ2VzdCAob3BlbnNvdXJjZSkKCi9JbmZvIDggMCBSCi9Sb290IDcgMCBSCi9TaXplIDEyCj4+CnN0YXJ0eHJlZgoyODQ4CiUlRU9GCg==";
const SAMPLE_PDF_B64 = "JVBERi0xLjQKJZOMi54gUmVwb3J0TGFiIEdlbmVyYXRlZCBQREYgZG9jdW1lbnQgKG9wZW5zb3VyY2UpCjEgMCBvYmoKPDwKL0YxIDIgMCBSIC9GMiAzIDAgUiAvRjMgNCAwIFIKPj4KZW5kb2JqCjIgMCBvYmoKPDwKL0Jhc2VGb250IC9IZWx2ZXRpY2EgL0VuY29kaW5nIC9XaW5BbnNpRW5jb2RpbmcgL05hbWUgL0YxIC9TdWJ0eXBlIC9UeXBlMSAvVHlwZSAvRm9udAo+PgplbmRvYmoKMyAwIG9iago8PAovQmFzZUZvbnQgL1RpbWVzLUJvbGQgL0VuY29kaW5nIC9XaW5BbnNpRW5jb2RpbmcgL05hbWUgL0YyIC9TdWJ0eXBlIC9UeXBlMSAvVHlwZSAvRm9udAo+PgplbmRvYmoKNCAwIG9iago8PAovQmFzZUZvbnQgL1RpbWVzLVJvbWFuIC9FbmNvZGluZyAvV2luQW5zaUVuY29kaW5nIC9OYW1lIC9GMyAvU3VidHlwZSAvVHlwZTEgL1R5cGUgL0ZvbnQKPj4KZW5kb2JqCjUgMCBvYmoKPDwKL0NvbnRlbnRzIDExIDAgUiAvTWVkaWFCb3ggWyAwIDAgNjEyIDc5MiBdIC9QYXJlbnQgMTAgMCBSIC9SZXNvdXJjZXMgPDwKL0ZvbnQgMSAwIFIgL1Byb2NTZXQgWyAvUERGIC9UZXh0IC9JbWFnZUIgL0ltYWdlQyAvSW1hZ2VJIF0KPj4gL1JvdGF0ZSAwIC9UcmFucyA8PAoKPj4gCiAgL1R5cGUgL1BhZ2UKPj4KZW5kb2JqCjYgMCBvYmoKPDwKL0NvbnRlbnRzIDEyIDAgUiAvTWVkaWFCb3ggWyAwIDAgNjEyIDc5MiBdIC9QYXJlbnQgMTAgMCBSIC9SZXNvdXJjZXMgPDwKL0ZvbnQgMSAwIFIgL1Byb2NTZXQgWyAvUERGIC9UZXh0IC9JbWFnZUIgL0ltYWdlQyAvSW1hZ2VJIF0KPj4gL1JvdGF0ZSAwIC9UcmFucyA8PAoKPj4gCiAgL1R5cGUgL1BhZ2UKPj4KZW5kb2JqCjcgMCBvYmoKPDwKL0NvbnRlbnRzIDEzIDAgUiAvTWVkaWFCb3ggWyAwIDAgNjEyIDc5MiBdIC9QYXJlbnQgMTAgMCBSIC9SZXNvdXJjZXMgPDwKL0ZvbnQgMSAwIFIgL1Byb2NTZXQgWyAvUERGIC9UZXh0IC9JbWFnZUIgL0ltYWdlQyAvSW1hZ2VJIF0KPj4gL1JvdGF0ZSAwIC9UcmFucyA8PAoKPj4gCiAgL1R5cGUgL1BhZ2UKPj4KZW5kb2JqCjggMCBvYmoKPDwKL1BhZ2VNb2RlIC9Vc2VOb25lIC9QYWdlcyAxMCAwIFIgL1R5cGUgL0NhdGFsb2cKPj4KZW5kb2JqCjkgMCBvYmoKPDwKL0F1dGhvciAoXChhbm9ueW1vdXNcKSkgL0NyZWF0aW9uRGF0ZSAoRDoyMDI2MTExNjIyMzQ1NyswMCcwMCcpIC9DcmVhdG9yIChcKHVuc3BlY2lmaWVkXCkpIC9LZXl3b3JkcyAoKSAvTW9kRGF0ZSAoRDoyMDI2MTExNjIyMzQ1NyswMCcwMCcpIC9Qcm9kdWNlciAoUmVwb3J0TGFiIFBERiBMaWJyYXJ5IC0gXChvcGVuc291cmNlXCkpIAogIC9TdWJqZWN0IChcKHVuc3BlY2lmaWVkXCkpIC9UaXRsZSAoXChhbm9ueW1vdXNcKSkgL1RyYXBwZWQgL0ZhbHNlCj4+CmVuZG9iagoxMCAwIG9iago8PAovQ291bnQgMyAvS2lkcyBbIDUgMCBSIDYgMCBSIDcgMCBSIF0gL1R5cGUgL1BhZ2VzCj4+CmVuZG9iagoxMSAwIG9iago8PAovRmlsdGVyIFsgL0FTQ0lJODVEZWNvZGUgL0ZsYXRlRGVjb2RlIF0gL0xlbmd0aCAxNDU0Cj4+CnN0cmVhbQpHYXRVMkA7aG8xJkgvMi0wZm8hJ1YiLkE5Mk5FNEMzLzphRGBBK1ZoLm9sRE5MO2RzNCRiJE1YXSJidGNNbnF1RkUoVlRRTTZQWyRII01UUSkkMzInJkclaikhNThVKmdHSyJANlAnPjs+QFJxVl8kZVEmU1dWcyVRVyc5cUNqWyw4KWstNlZtTDUvPTJVVl9bJSY7SD8tOUAkJGxQUGc/clhxVjxtXVRdQS8/WldDcSFMMUZiU1J1NC82NnVRSVUuPFdkXm9sPitTWm4tP2Y9cSkhamdlRWtCUjUwO28tWHEtYCFyS0VGJTAlI1ZrTl8/LlxuQldmVF0/X1FrWEFSX2ZOL0JwbGNzcSQzTjVSL0hHdSFFO0lrazBdM2M+VlBaMktBbiZnKSdobyhpVyo9cz81O1VRYmtGNFRCLFZKVGBCMGxycHNKVHVgSHVVS19OT0AqPmdcXl9MPlN1L1cmdCV0SjNDOTFoQz04ZFwqIi1kYldcQ14rUT9aLj0iSW44UTpWcURxKERSODNPO2luQz9NbnNiImJqNyJaXEc/Jj8/Uy1bZlE2ayRFaTRcaWNfIjtIaDM7Z14uYChnJCgraWlQXS1mbzosOCtpOypwWj1SOGY4TEFPL3RsXkY6J2lQWGUuai1NS1c1JDckOmAjOFI9bFRodSc1MXVwKytVQytNRThqOiJgWkFgaUJfKXJSTVZQTW8wVG9gT0dAYTxDLVFMO1Ewbl10SExyIj5iVj8pbk0wR2guNWRZSlJgYWE8KHQjPylpSTg4QEFiVnEyPms3KTczWytjYS9TUE88WV5VYztTcWwjVXRxPGBUcCE/LlNAOV5yVC1oZTwmPHJcb1BXMzwvWFdgLV4zQCVATm1qS0pJWklPTFcwTVhrajJIWj5ZTCFoQTg5cWtQOi1xYmA5aUtcIi1uKC0xbW1rSC9YZT9ERFgmYGFfRGlPJ2YxQnM9JkA4VzpGYmlTZWVuMT88UCRpM2tTWXEoQTkpIiZma0pRQUdoZXVfOWdSQ1RKbUxoU1xvTy1tcDhWQD8yR1c4TTpgRyRaVDguMkZTYWkmJSo2LT1eZ04xYDVzbG5UKXUzLE1BKyItdFEkOHBHO21YW1FJOGUxXVRBcjE1QGltalJKJCFdTiteOCN1P0knZVYoVGhYZFoubVVrYURiU0Mrck4pTSdEbCpeTGpxSzkxLmdfK0w0Wz8pKGpjOV0zXmI3IWEjXSNXLjhQVkVZcTgkIylOIWlmK3VqXFBSaElDb1BqLFhmblI1UllzdXRXZ04za2dOI0xPVURybjpzJiZPS2QkcXQuJChhZlpkbjJiPDYvckMjM15TbEVBa3EpK0AzcWJZVC0nVCIqbWdGN2Y2ViEsSXNbdDdbOCFWUjA/V2ZCT2RBTysjOypENEo5cmBRQjNqOE5OPTQrJjohVSQlRnRsTEpvPzpuJyJFKi82ZzpNaTpYTmJxPTQhSk5ncUtDaEgpSWJlUmNuTCtAM14jZFlhNUloOTtLLm9OMVA8RTNQJEIvLzkmVyJJRk0mU1hFMCUmI2g2WlVBaXU0NkYmXWAhQEA9SjVdI247b2dhYnBybzRYbjpVRUNkUVFoJDFSSlBRImtdUSJHMENHODo3RyNRUGdMO1FNRyIhI1NKUCIsJixiKTQ0RFlXdDZPKyQibXEhMFZ0YktkLkFhQltvYWpnJEJdS2VvPks1UCVcWENJN3BZKnBAcnU5IV9EUy1cYTJeJCovKTxtJkxdb3FUJylNLUJEVVFJS0xcPCYxNDlXME5yVW5ZODkjcylJTEBOQzczS2ZmZDtdMnNlRWU2QGQpSDpTP1tEcyg0cUxDSXQkZXUqUlA1SltlPjhPWzBaWXBSOzQmK2IzL2E1YFAtNEd1NTVDcF5kI0QoQFxBXE9ZS1IwP1pNTlcwUmZZZk9dN0ltQHFXcF1+PmVuZHN0cmVhbQplbmRvYmoKMTIgMCBvYmoKPDwKL0ZpbHRlciBbIC9BU0NJSTg1RGVjb2RlIC9GbGF0ZURlY29kZSBdIC9MZW5ndGggMjgyCj4+CnN0cmVhbQpHYXQ9YjV1NUJQJSMrMEsoJTk0J1BeODpuKl5QQWtMSj5vNWFCIzJBLkkhLy45YD1dRlYqYTFZIUVsa2xrTkFiKGN0TGZoOkI+XHVcOWZPSylUST1kb2BqT2YwO2M8W1pvQi5PZlhAb048R1ExdW9wKjg9OlFrXFs5dDpNVlNGVEszRFZDUGA6VycrITMkSG9cU142SXIoY0csS2dGNyhVYUxgME0zNipKY1YnMmVTODYuXmY3cFVNXjtrS0c4XTNgPSRedF1ePktAWHMxbT0tZ21aIVU8Q11Tbk9WXzMnbCNBKzFcdCdwPEEnaWFcJU09L0g4VzI8YUNrMHQ7LjIvbGlvZVhLcT9RVXRfPTA6bmReZScyISRtfj5lbmRzdHJlYW0KZW5kb2JqCjEzIDAgb2JqCjw8Ci9GaWx0ZXIgWyAvQVNDSUk4NURlY29kZSAvRmxhdGVEZWNvZGUgXSAvTGVuZ3RoIDU2NAo+PgpzdHJlYW0KR2F0VW9iQVEmZyY0UT9tTUhQJlsnSjJbTVVgU0A2MSg9VV4+aCpHOiMwOTgxUiJVLzdYc0JuN2hqNzYoKCtwIjY6ZElAKV8uYDhRYmU0LmBJOlc2ayd1My9RamJhJjMrPFErZmAnQFhbT0woUThvJSJcM2koKEx1W1BeMXVnO2ZXW05WbzQqSzw0RFJxRT8yRkIkQTZnRmgxKmkvLmEpcy9yPnAvJHQhcGAoPF1abixmbUNHYG47ckZLUmRANig8YDB0IUkmVUIuRE5MKSE7UWBYYHJZN2pJRSsjQkdKVUxiKF82bGlASkMrbEEua1ZlJi5KLCRbSj0tcz81SzhAPCpTUV1JPWYuSUxYbylMVkg7UmlwcVM7cGZTUkd0QS40NE8zajI3YTY5aW08OiZvTU5pYmViQlJnUXNFaiN1SGxZRmZzQDxIaTBraU9NXDhaVk5haktvSWopO2pqZEJBX29iUzUtJyQvakxvSHI7X1wxZyhgbmddMEt0J1NsLVNcU21wU0lFa0c8SSEuQFhbQDF0Qjw+MD1qQU0pV0k9QiUxYnQhSiNmMGlfTlslX1BwIVJQYjs+J2Ihal9MZC9rc2M9Ri5CIy09R2EwNCxYXDxrT1prR1UxJDxpNFIoRGJBLkg9c01dYTstWlUkKT9zVTwzREIhPylYUidZNSQyYWk6W28pKUI4RUVAXlBDREJqNyJuLjlYa0drYU4kQ19gWlU7Nz9WR1k4MmlGRGluQz1SS34+ZW5kc3RyZWFtCmVuZG9iagp4cmVmCjAgMTQKMDAwMDAwMDAwMCA2NTUzNSBmIAowMDAwMDAwMDYxIDAwMDAwIG4gCjAwMDAwMDAxMTIgMDAwMDAgbiAKMDAwMDAwMDIxOSAwMDAwMCBuIAowMDAwMDAwMzI3IDAwMDAwIG4gCjAwMDAwMDA0MzYgMDAwMDAgbiAKMDAwMDAwMDYzMSAwMDAwMCBuIAowMDAwMDAwODI2IDAwMDAwIG4gCjAwMDAwMDEwMjEgMDAwMDAgbiAKMDAwMDAwMTA5MCAwMDAwMCBuIAowMDAwMDAxMzcwIDAwMDAwIG4gCjAwMDAwMDE0NDIgMDAwMDAgbiAKMDAwMDAwMjk4OCAwMDAwMCBuIAowMDAwMDAzMzYxIDAwMDAwIG4gCnRyYWlsZXIKPDwKL0lEIApbPGQyZjk0MDJlNTA5MGYzMDhlMzg2NDRhZmRlODNmMmRkPjxkMmY5NDAyZTUwOTBmMzA4ZTM4NjQ0YWZkZTgzZjJkZD5dCiUgUmVwb3J0TGFiIGdlbmVyYXRlZCBQREYgZG9jdW1lbnQgLS0gZGlnZXN0IChvcGVuc291cmNlKQoKL0luZm8gOSAwIFIKL1Jvb3QgOCAwIFIKL1NpemUgMTQKPj4Kc3RhcnR4cmVmCjQwMTYKJSVFT0YK";

/* ---------- helpers ---------- */
const TODAY = "2026-11-18";
const r2 = (n) => Math.round(n * 100) / 100;
const fmt = (n, d = 2) => (n == null || isNaN(n) ? "n/a" : (n < 0 ? "-" : "") + "$" + Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d }));
const fmtDate = (s) => (s ? new Date(s + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "");
const addDays = (s, n) => { const d = new Date(s + "T12:00:00"); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
const daysBetween = (a, b) => Math.round((new Date(b + "T12:00:00") - new Date(a + "T12:00:00")) / 86400000);
const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const num = (v) => (v === null || v === undefined || v === "" || isNaN(Number(v)) ? null : Number(v));
const rng32 = (a) => () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

/* ---------- reference data ---------- */
const CPT = { "97110": "Therapeutic exercise", "97140": "Manual therapy", "97530": "Therapeutic activities", "97112": "Neuromuscular re-education", "97161": "PT evaluation, low complexity", "97010": "Hot or cold packs", "97750": "Functional capacity evaluation", "97545": "Work hardening, first 2 hours", "97546": "Work hardening, each additional hour" , "97116": "Gait training", "97032": "Electrical stimulation, manual", "97035": "Ultrasound", "97162": "PT evaluation, moderate complexity", "97163": "PT evaluation, high complexity", "97164": "PT re-evaluation" };
const CPT_LIST = Object.keys(CPT);
const CHARGE = { "97110": 85, "97140": 80, "97530": 95, "97112": 90, "97161": 210 };
const FS_CASCADIA = { "97110": 42, "97140": 39.5, "97530": 48, "97112": 46, "97161": 138 };
const FS_MEDICARE = { "97110": 29.5, "97140": 27.8, "97530": 34.1, "97112": 33.4, "97161": 98.2 };
const FS_MEDICAID = { "97110": 21.4, "97140": 20.1, "97530": 24.8, "97112": 24.1, "97161": 71 };
const METHOD = { percent_of_fee_schedule: "% of fee schedule", per_visit: "Per visit", per_unit: "Per unit", case_rate: "Case rate", per_diem: "Per diem", per_code: "Flat rate per code", percent_of_billed_charges: "% of billed charges", other: "Other", multiple: "Multiple" };

/* ---------- contract model ---------- */
const NUMBERS = { cascadia: "CTR-2025-0147", summit: "CTR-2024-0112", keystone: "CTR-2025-0063" };
function buildContract({ contract, plans, feeSchedules, terms }, extra = {}) {
  const c = { ...contract, ...extra };
  c.feeSchedules = feeSchedules || {};
  c.number = c.number || NUMBERS[c.id] || "CTR-" + String(c.effectiveStart || "2026").slice(0, 4) + "-0000";
  c.rows = plans.flatMap((p) => {
    const fs = (feeSchedules && feeSchedules[p.feeSchedule]) || {};
    const mk = (cpt) => ({
      id: `${c.id}-${slug(p.plan)}-${slug(cpt)}`, contractId: c.id, svc: cpt === "All PT codes" ? "All PT services" : (CPT[cpt] || cpt), year: null, basis: null, payer: p.payer, payerGroup: p.payerGroup, planType: p.planType, plan: p.plan, cpt,
      method: p.method, base: fs[cpt] != null ? Number(fs[cpt]) : null, discount: p.discountPct != null ? Number(p.discountPct) : null,
      flat: p.flatRate != null ? Number(p.flatRate) : null, facility: p.facilities || "All facilities", state: p.states || "",
      units: p.method === "per_visit" ? `Per visit, max ${p.maxUnits || 4} units` : "Per unit", apptType: cpt === "97161" ? "Evaluation only" : "All",
      start: c.effectiveStart, end: c.effectiveEnd, escalates: !!p.escalates, source: p.source || "",
    });
    return p.method === "per_visit" ? [mk("All PT codes")] : CPT_LIST.map(mk);
  });
  c.plans = plans;
  c.terms = (terms || []).map((t, i) => ({
    ...t, id: `${c.id}-t${i}`,
    ruleKey: /escalat|increas|\brise|\braise|annual|1\.0\d\d/i.test((t.summary || "") + " " + (t.then || "")) ? "escalator" : /\bPTA\b|\bCQ\b|assistant/i.test((t.summary || "") + " " + (t.then || "")) ? "pta" : null,
  }));
  return c;
}

const CASCADIA_RAW = {
  contract: { id: "cascadia", masterPayer: "Cascadia Mutual Health", provider: "Ridgeline Physical Therapy Group", effectiveStart: "2025-01-01", effectiveEnd: "2027-12-31", escalatorPct: 2.5, escalatorStart: "2026-01-01", ptaPct: 85, disputeDays: 180 },
  plans: [
    { payer: "Cascadia Commercial", payerGroup: "Commercial", planType: "PPO", plan: "Choice PPO", method: "percent_of_fee_schedule", discountPct: 78, feeSchedule: "B", facilities: "All facilities", states: "CT, MA", escalates: true, source: "78% of the Cascadia Outpatient Therapy Fee Schedule" },
    { payer: "Cascadia Commercial", payerGroup: "Commercial", planType: "HMO", plan: "Select HMO", method: "per_visit", flatRate: 64, maxUnits: 4, facilities: "Hartford, Stamford", states: "CT", escalates: true, source: "flat rate of $64.00 per visit" },
    { payer: "Cascadia Medicare Advantage", payerGroup: "Medicare", planType: "Medicare Advantage", plan: "Senior Plus", method: "percent_of_fee_schedule", discountPct: 95, feeSchedule: "C", facilities: "All facilities", states: "CT, MA", escalates: false, source: "95% of the current Medicare Physician Fee Schedule" },
  ],
  feeSchedules: { B: FS_CASCADIA, C: FS_MEDICARE },
};
const CASCADIA_TERMS = [
  { section: "4.3", category: "Rate", summary: "Choice PPO and Select HMO rates rise 2.5% each January 1, starting 2026.", when: "Plan is Choice PPO or Select HMO and service date is on or after 1/1/2026", then: "Multiply the contracted rate by 1.025", source: "On January 1 of each year beginning January 1, 2026" },
  { section: "5.1", category: "License", summary: "Services by a PTA billed with modifier CQ are paid at 85% of the rate.", when: "Claim line has modifier CQ", then: "Pay 85% of the contracted rate", source: "billed with modifier CQ" },
  { section: "5.2", category: "State", summary: "Massachusetts lines must name the supervising licensed PT as rendering provider.", when: "Facility state is MA", then: "Hold the claim if any line is missing the supervising PT", source: "supervising licensed physical therapist" },
  { section: "6.1", category: "Authorization", summary: "Select HMO covers 30 visits per plan year, with authorization from visit 13.", when: "Select HMO visit number is 13 or higher", then: "Require authorization before the visit is scheduled", source: "Authorization is required beginning with visit 13" },
  { section: "9.2", category: "Appeals", summary: "Payment disputes must be filed within 180 days of the remittance date.", when: "An underpayment is found on a Cascadia remittance", then: "Set the appeal deadline to remittance date plus 180 days", source: "within 180 days of the remittance date" },
];
const CASCADIA_CANON = buildContract({ ...CASCADIA_RAW, terms: CASCADIA_TERMS }, { file: "Cascadia_Participation_Agreement_2025.pdf", uploaded: "Today" });

const SUMMIT = buildContract({
  contract: { id: "summit", masterPayer: "Summit Care Alliance", provider: "Ridgeline Physical Therapy Group", effectiveStart: "2024-07-01", effectiveEnd: "2027-06-30", escalatorPct: null, escalatorStart: null, ptaPct: 100, disputeDays: 150 },
  plans: [{ payer: "Summit Commercial", payerGroup: "Commercial", planType: "PPO", plan: "Summit PPO", method: "percent_of_fee_schedule", discountPct: 82, feeSchedule: "C", facilities: "All facilities", states: "CT, MA, RI", escalates: false, source: "" }],
  feeSchedules: { C: FS_MEDICARE },
  terms: [
    { section: "3.2", category: "License", summary: "Services by a PTA are paid at 100% of the contracted rate.", when: "Claim line has modifier CQ", then: "Pay 100% of the contracted rate", source: "" },
    { section: "8.1", category: "Appeals", summary: "Payment disputes must be filed within 150 days of the remittance date.", when: "An underpayment is found on a Summit remittance", then: "Set the appeal deadline to remittance date plus 150 days", source: "" },
  ],
}, { file: "Summit_Care_Agreement_2024.pdf", uploaded: "Mar 2026", version: 3, original: "Jul 2024", amendments: [
  { version: 2, on: "Jan 2025", file: "Summit_Amendment_1_2025.pdf", reason: "Added the Providence, RI facility" },
  { version: 3, on: "Mar 2026", file: "Summit_Amendment_2_2026.pdf", reason: "Appeal window changed from 120 to 150 days (Section 8.1)" },
] });

const KEYSTONE = buildContract({
  contract: { id: "keystone", masterPayer: "Keystone Health Partners", provider: "Ridgeline Physical Therapy Group", effectiveStart: "2025-04-01", effectiveEnd: "2027-03-31", escalatorPct: null, escalatorStart: null, ptaPct: 100, disputeDays: 120 },
  plans: [{ payer: "Keystone Medicaid", payerGroup: "Medicaid", planType: "Medicaid managed care", plan: "Keystone Medicaid", method: "per_unit", feeSchedule: "M", facilities: "Hartford, Stamford", states: "CT", escalates: false, source: "" }],
  feeSchedules: { M: FS_MEDICAID },
  terms: [{ section: "7.4", category: "Appeals", summary: "Payment disputes must be filed within 120 days of the remittance date.", when: "An underpayment is found on a Keystone remittance", then: "Set the appeal deadline to remittance date plus 120 days", source: "" }],
}, { file: "Keystone_Medicaid_Addendum_2025.pdf", uploaded: "Mar 2026" });

/* More default contracts, one per pricing scenario in "[ATI] Pricing Engine Designs" (Dec 18). Payers are fictional.
   Fee schedule amounts for 97110, 97112, 97140 and 97530 come from that doc. 97161 is illustrative. */
const FS_SCENARIO = { "97110": 64.34, "97140": 93.56, "97530": 61.46, "97112": 67.42, "97161": 104.75 };
const RPT = "Ridgeline Physical Therapy Group";
const appealTerm = (sec, days, who) => ({ section: sec, category: "Appeals", summary: `Payment disputes must be filed within ${days} days of the remittance date.`, when: `An underpayment is found on a ${who} remittance`, then: `Set the appeal deadline to remittance date plus ${days} days`, source: "" });
const MORE_CONTRACTS = [
  buildContract({
    contract: { id: "granite", number: "CTR-2025-0188", masterPayer: "Granite Mutual Insurance", provider: RPT, effectiveStart: "2025-07-01", effectiveEnd: "2027-06-30", escalatorPct: null, escalatorStart: null, ptaPct: null, disputeDays: 180 },
    plans: [{ payer: "Granite Commercial", payerGroup: "Commercial", planType: "PPO", plan: "Granite PPO", method: "per_visit", flatRate: 110, facilities: "Hartford, Stamford", states: "CT", escalates: false, source: "" }],
    feeSchedules: {},
    terms: [
      { section: "4.1", category: "Rate", summary: "Each visit is paid a flat $110, whatever codes or units are billed.", when: "A visit is billed", then: "Pay $110 for the visit", source: "" },
      appealTerm("9.2", 180, "Granite"),
    ],
  }, { file: "Granite_Mutual_Agreement_2025.pdf", uploaded: "Nov 2025", version: 2, original: "Jun 2025", amendments: [
    { version: 2, on: "Nov 2025", file: "Granite_Amendment_1_2025.pdf", reason: "Flat visit rate raised from $105 to $110 (Section 4.1)" },
  ] }),
  buildContract({
    contract: { id: "bayview", number: "CTR-2025-0204", masterPayer: "Bayview Health Plan", provider: RPT, effectiveStart: "2025-10-01", effectiveEnd: "2027-09-30", escalatorPct: null, escalatorStart: null, ptaPct: null, disputeDays: 120 },
    plans: [{ payer: "Bayview Commercial", payerGroup: "Commercial", planType: "HMO", plan: "Bayview HMO", method: "percent_of_fee_schedule", discountPct: 100, feeSchedule: "B", facilities: "All facilities", states: "CT, MA", escalates: false, source: "" }],
    feeSchedules: { B: FS_SCENARIO },
    terms: [
      { section: "4.3", category: "Rate", summary: "Each visit is paid $120 or the fee schedule total, whichever is lower.", when: "The fee schedule total for a visit is over $120", then: "Pay $120, split across the lines by their share", source: "" },
      appealTerm("8.4", 120, "Bayview"),
    ],
  }, { file: "Bayview_Health_Agreement_2025.pdf", uploaded: "Sep 2025" }),
  buildContract({
    contract: { id: "pioneer", number: "CTR-2026-0011", masterPayer: "Pioneer Senior Health", provider: RPT, effectiveStart: "2026-01-01", effectiveEnd: "2026-12-31", escalatorPct: null, escalatorStart: null, ptaPct: null, disputeDays: 120 },
    plans: [{ payer: "Pioneer Medicare Advantage", payerGroup: "Medicare", planType: "Medicare Advantage", plan: "Pioneer Advantage", method: "percent_of_fee_schedule", discountPct: 100, feeSchedule: "P", facilities: "All facilities", states: "CT, MA, RI", escalates: false, source: "" }],
    feeSchedules: { P: FS_SCENARIO },
    terms: [
      { section: "5.2", category: "Rate", summary: "Multiple procedure payment reduction: the unit with the highest practice-expense RVU is paid in full, and the practice-expense portion of every other eligible unit is cut 50%, using the 2025 CMS method.", when: "A visit has more than one MPPR-eligible unit", then: "Cut 50% of the practice-expense portion of secondary units", source: "" },
      { section: "5.3", category: "Rate", summary: "Services furnished in whole or in part by a physical or occupational therapy assistant (modifier CQ or CO) are paid at 85% of the rate after the multiple procedure reduction.", when: "A claim line has modifier CQ or CO", then: "Pay 85% of the rate (15% reduction), after the multiple procedure reduction", source: "" },
      { section: "5.4", category: "Rate", summary: "Medicare sequestration: Medicare's payment is reduced 2% of its 80% share (1.6% of the allowed amount). Patient coinsurance is not reduced.", when: "A Medicare claim is paid", then: "Reduce Medicare's payment by 2% of its 80% share", source: "" },
      appealTerm("10.1", 120, "Pioneer"),
    ],
  }, { file: "Pioneer_Senior_Health_Agreement_2026.pdf", uploaded: "Dec 2025" }),
  buildContract({
    contract: { id: "lakeshore", number: "CTR-2025-0231", masterPayer: "Lakeshore Casualty", provider: RPT, effectiveStart: "2025-05-01", effectiveEnd: "2027-04-30", escalatorPct: null, escalatorStart: null, ptaPct: null, disputeDays: 90 },
    plans: [{ payer: "Lakeshore Casualty WC", payerGroup: "Workers' Comp", planType: "Workers' compensation", plan: "Lakeshore WC", method: "per_visit", flatRate: 115, facilities: "Springfield, Worcester", states: "MA", escalates: false, source: "" }],
    feeSchedules: {},
    terms: [
      { section: "3.1", category: "Rate", summary: "A standard PT visit is paid a flat $115.", when: "A visit is billed", then: "Pay $115 for the visit", source: "" },
      { section: "3.4", category: "Rate", summary: "Functional capacity evaluation (97750) is carved out at $350 per service.", when: "A claim line has 97750", then: "Pay $350 per service, on top of the visit rate", source: "" },
      { section: "3.5", category: "Rate", summary: "Work hardening is carved out: $250 for 97545 (first two hours) and $100 per additional hour for 97546.", when: "A claim line has 97545 or 97546", then: "Pay $250 for 97545 and $100 per hour of 97546, on top of the visit rate", source: "" },
      appealTerm("7.2", 90, "Lakeshore"),
    ],
  }, { file: "Lakeshore_WC_Agreement_2025.pdf", uploaded: "Apr 2025" }),
  buildContract({
    contract: { id: "meridian", number: "CTR-2026-0027", masterPayer: "Meridian Health Network", provider: RPT, effectiveStart: "2026-02-01", effectiveEnd: "2028-01-31", escalatorPct: null, escalatorStart: null, ptaPct: null, disputeDays: 150 },
    plans: [{ payer: "Meridian Commercial", payerGroup: "Commercial", planType: "EPO", plan: "Meridian EPO", method: "per_unit", feeSchedule: "D", facilities: "Hartford, Providence", states: "CT, RI", escalates: false, source: "" }],
    feeSchedules: { D: FS_SCENARIO },
    terms: [
      { section: "4.6", category: "Rate", summary: "At most 4 units are paid per visit: the 4 highest-paying eligible units.", when: "A visit has more than 4 eligible units", then: "Pay the 4 highest-paying units and deny the rest", source: "" },
      appealTerm("9.1", 150, "Meridian"),
    ],
  }, { file: "Meridian_Network_Agreement_2026.pdf", uploaded: "Jan 2026" }),
  buildContract({
    contract: { id: "coastal", number: "CTR-2026-0042", masterPayer: "Coastal Choice Health", provider: RPT, effectiveStart: "2026-03-01", effectiveEnd: "2028-02-29", escalatorPct: null, escalatorStart: null, ptaPct: null, disputeDays: 180 },
    plans: [{ payer: "Coastal Choice", payerGroup: "Commercial", planType: "PPO", plan: "Coastal PPO", method: "percent_of_fee_schedule", discountPct: 100, feeSchedule: "E", facilities: "All facilities", states: "CT, MA, RI", escalates: false, source: "" }],
    feeSchedules: { E: FS_SCENARIO },
    terms: [
      { section: "5.1", category: "Rate", summary: "At most 4 units are paid per visit: the 4 highest-paying eligible units. This is applied before the payment reduction in 5.2.", when: "A visit has more than 4 eligible units", then: "Pay the 4 highest-paying units and deny the rest", source: "" },
      { section: "5.2", category: "Rate", summary: "Multiple procedure payment reduction: the kept unit with the highest practice-expense RVU is paid in full, and the practice-expense portion of every other eligible unit is cut 50%.", when: "A visit has more than one MPPR-eligible unit", then: "Cut 50% of the practice-expense portion of secondary units", source: "" },
      appealTerm("11.3", 180, "Coastal"),
    ],
  }, { file: "Coastal_Choice_Agreement_2026.pdf", uploaded: "May 2026", version: 2, original: "Feb 2026", amendments: [
    { version: 2, on: "May 2026", file: "Coastal_Amendment_1_2026.pdf", reason: "Added the 4-unit maximum, applied before MPPR (Section 5.1)" },
  ] }),
];
const DEFAULT_CONTRACTS = [SUMMIT, KEYSTONE, ...MORE_CONTRACTS];

const CANON = { cascadia: CASCADIA_CANON, summit: SUMMIT, keystone: KEYSTONE };

/* ---------- expected allowed engine ---------- */
function calcUnit(row, contract, dos, on, cq) {
  const steps = [];
  let v;
  if (row.method === "percent_of_fee_schedule") {
    if (row.base == null) { steps.push({ k: "miss", label: `${row.discount}% of ${row.basis || "a fee schedule"}`, note: "That fee schedule is not in this contract", value: null }); return { steps, amount: null }; }
    steps.push({ k: "fs", label: `Fee schedule, CPT ${row.cpt}`, note: row.basisResolved ? "Loaded schedule: " + row.basisResolved : "Contract exhibit", value: row.base });
    v = r2((row.base * row.discount) / 100);
    steps.push({ k: "disc", label: `Contracted rate, ${row.discount}% of fee schedule`, note: `${fmt(row.base)} x ${row.discount}%`, value: v });
  } else if (row.method === "percent_of_billed_charges") {
    steps.push({ k: "billed", label: `${row.discount}% of billed charges`, note: "Depends on the billed amount of each claim", value: null }); return { steps, amount: null };
  } else if (row.method === "per_visit") {
    v = row.flat; steps.push({ k: "flat", label: "Flat visit rate", note: "Paid once per visit", value: v });
  } else if (row.base == null && row.flat != null) {
    v = row.flat; steps.push({ k: "flat", label: METHOD[row.method] || "Contracted rate", note: "As written in the contract", value: v });
  } else if (row.base == null) {
    steps.push({ k: "na", label: "No rate found for this row", note: "", value: null }); return { steps, amount: null };
  } else {
    v = row.base; steps.push({ k: "unit", label: `Contracted unit rate, CPT ${row.cpt}`, note: "Per 15 minute unit", value: v });
  }
  if (row.escalates && contract.escalatorPct && contract.escalatorStart && dos >= contract.escalatorStart) {
    const active = !!on[contract.id + ":escalator"];
    const nv = active ? r2(v * (1 + contract.escalatorPct / 100)) : v;
    steps.push({ k: "esc", rule: "escalator", label: `Annual escalator, +${contract.escalatorPct}%`, note: `Applies to service dates from ${fmtDate(contract.escalatorStart)}`, value: nv, active, draft: on[contract.id + ":escalator"] === "draft" });
    v = nv;
  }
  if (cq && contract.ptaPct != null && row.method !== "per_visit") {
    const active = !!on[contract.id + ":pta"];
    const nv = active ? r2((v * contract.ptaPct) / 100) : v;
    steps.push({ k: "pta", rule: "pta", label: `PTA services (modifier CQ), paid at ${contract.ptaPct}%`, note: "Applies when a PTA delivers the service", value: nv, active, draft: on[contract.id + ":pta"] === "draft" });
    v = nv;
  }
  return { steps, amount: v };
}
const findRow = (contract, claim, cpt) => {
  const rows = contract.rows.filter((r) => r.plan.toLowerCase().includes(claim.planKey));
  return rows.find((r) => r.cpt === cpt) || rows.find((r) => r.method === "per_visit") || null;
};
function expectedLines(claim, contract, on) {
  return claim.lines.map((l, i) => {
    const row = findRow(contract, claim, l.cpt);
    if (!row) return null;
    if (row.method === "per_visit") return i === 0 ? calcUnit(row, contract, claim.dos, on, false).amount : 0;
    return r2(calcUnit(row, contract, claim.dos, on, l.cq).amount * l.units);
  });
}

/* ---------- synthetic claims ---------- */
const PLAN_META = {
  choice: { plan: "Choice PPO", master: "Cascadia Mutual Health", contractId: "cascadia", group: "Commercial", w: 30 },
  select: { plan: "Select HMO", master: "Cascadia Mutual Health", contractId: "cascadia", group: "Commercial", w: 12 },
  senior: { plan: "Senior Plus", master: "Cascadia Mutual Health", contractId: "cascadia", group: "Medicare", w: 12 },
  summit: { plan: "Summit PPO", master: "Summit Care Alliance", contractId: "summit", group: "Commercial", w: 30 },
  keystone: { plan: "Keystone Medicaid", master: "Keystone Health Partners", contractId: "keystone", group: "Medicaid", w: 16 },
};
const ALL5 = ["choice", "select", "senior", "summit", "keystone"];
const FACILITIES = [
  { name: "Hartford", state: "CT", plans: ALL5 }, { name: "Stamford", state: "CT", plans: ALL5 },
  { name: "Springfield", state: "MA", plans: ["choice", "senior", "summit"] }, { name: "Worcester", state: "MA", plans: ["choice", "senior", "summit"] },
  { name: "Providence", state: "RI", plans: ["summit"] },
];
const ON_ALL = { "cascadia:escalator": true, "cascadia:pta": true, "summit:pta": true };
const ON_NOESC = { "cascadia:escalator": false, "cascadia:pta": true, "summit:pta": true };
const HERO_ID = "CLM-26-30418";

const FIRST = ["Maya", "Marcus", "Elena", "Tomas", "Priya", "Noah", "Lucia", "Owen", "Sofia", "Daniel", "Amara", "Ravi", "Hana", "Leo", "Nina", "Jonas"];
const LAST = ["Okafor", "Lindqvist", "Ramos", "Haddad", "Whitcomb", "Nakamura", "Abara", "Petrov", "Calloway", "Duarte", "Eriksen", "Fontaine", "Gupta", "Hollis", "Ibarra", "Jensen"];
const PROVIDERS = ["Dr. Imani Brooks", "Dr. Carlos Vega", "Dr. Helen Park", "Dr. Theo Marsh", "Dr. Aiko Tanaka"];
function makeClaim(i, forced) {
  const rnd = rng32(1000 + i * 31);
  const f = forced || {};
  const fac = f.facility ? FACILITIES.find((x) => x.name === f.facility) : FACILITIES[Math.floor(rnd() * FACILITIES.length)];
  let planKey = f.planKey;
  if (!planKey) {
    const tot = fac.plans.reduce((s, k) => s + PLAN_META[k].w, 0); let x = rnd() * tot;
    for (const k of fac.plans) { x -= PLAN_META[k].w; if (x <= 0) { planKey = k; break; } }
    planKey = planKey || fac.plans[0];
  }
  const gap = 21 + Math.floor(rng32(555 + i)() * 10);
  const post = addDays("2025-12-10", Math.floor(rnd() * 343));
  const dos = f.dos || addDays(post, -gap);
  const a = rnd();
  const apptType = f.apptType || (a < 0.1 ? "Evaluation" : a < 0.8 ? "Follow-up" : a < 0.9 ? "Re-evaluation" : "Discharge");
  let lineSpec = f.lines;
  if (!lineSpec) {
    if (apptType === "Evaluation") lineSpec = [["97161", 1]].concat(rnd() < 0.5 ? [["97140", 1]] : []);
    else {
      const all4 = ["97110", "97140", "97530", "97112"];
      for (let k = all4.length - 1; k > 0; k--) { const j = Math.floor(rnd() * (k + 1)); const tmp = all4[k]; all4[k] = all4[j]; all4[j] = tmp; }   // a fixed shuffle, so every browser builds the same claims
      const pool = all4.slice(0, 2 + Math.floor(rnd() * 3));
      lineSpec = pool.map((c) => [c, c === "97110" ? 1 + Math.floor(rnd() * 3) : 1 + Math.floor(rnd() * 2)]);
    }
  }
  const cqOn = f.cq != null ? f.cq : apptType !== "Evaluation" && rnd() < 0.3;
  const meta = PLAN_META[planKey];
  const claim = {
    id: f.id || `CLM-26-${30000 + i * 7}`, patient: f.patient || String.fromCharCode(65 + Math.floor(rnd() * 26)) + "." + String.fromCharCode(65 + Math.floor(rnd() * 26)) + ".",
    pid: f.pid || "PT-" + (40000 + Math.floor(rnd() * 9999)), dos, facility: fac.name, state: fac.state, planKey, plan: meta.plan, master: meta.master, contractId: meta.contractId, group: meta.group,
    apptType, cq: cqOn, remitDate: f.remit || (f.dos ? addDays(dos, gap) : post), remitId: "835-" + (700000 + i * 13),
    lines: lineSpec.map(([cpt, units]) => ({ cpt, units, cq: cqOn && cpt !== "97161", billed: CHARGE[cpt] * units })),
  };
  const contract = CANON[claim.contractId];
  const truth = expectedLines(claim, contract, ON_ALL);
  let pattern = null;
  let paid = truth.slice();
  const roll = rnd();
  if ((planKey === "choice" || planKey === "select") && dos < "2026-10-01" && (f.pattern === "escalator" || roll < 0.10)) { pattern = "escalator"; paid = expectedLines(claim, contract, ON_NOESC); }
  else if (planKey === "summit" && claim.lines.some((l) => l.cq) && (f.pattern === "pta" || roll < 0.20)) { pattern = "pta"; paid = truth.map((t, k) => (claim.lines[k].cq ? r2(t * 0.85) : t)); }
  else if (planKey === "keystone" && claim.lines.some((l) => l.cpt === "97110") && claim.lines.some((l) => l.cpt === "97530") && (f.pattern === "bundling" || roll < 0.17)) { pattern = "bundling"; paid = truth.map((t, k) => (claim.lines[k].cpt === "97530" ? 0 : t)); }
  claim.lines.forEach((l, k) => { l.paid = paid[k]; });
  claim.pattern = pattern;
  claim.billed = claim.lines.reduce((s, l) => s + l.billed, 0);
  claim.paid = r2(claim.lines.reduce((s, l) => s + l.paid, 0));
  const rx = rng32(7000 + i * 17);
  claim.name = f.name || FIRST[Math.floor(rx() * FIRST.length)] + " " + LAST[Math.floor(rx() * LAST.length)];
  claim.provider = f.provider || PROVIDERS[(FACILITIES.findIndex((x) => x.name === claim.facility) + Math.floor(rx() * 2)) % PROVIDERS.length];
  claim.assignee = f.assignee !== undefined ? f.assignee : rx() < 0.28 ? "LR" : null;
  return claim;
}
const HERO = makeClaim(0, { id: HERO_ID, patient: "M.O.", pid: "PT-48213", dos: "2026-08-14", facility: "Hartford", planKey: "choice", apptType: "Follow-up", lines: [["97110", 3], ["97140", 1], ["97530", 2]], cq: false, remit: "2026-09-08", pattern: "escalator", name: "Marcus Okafor", provider: "Dr. Imani Brooks", assignee: "LR" });
const CLAIMS = [HERO, ...Array.from({ length: 1499 }, (_, i) => makeClaim(i + 1))];
/* an appeal history for the payers that were already on file, so recovery numbers have something behind them */
const SEED_APPEALS = (() => {
  const out = {}; const rr = rng32(91); let n = 3000;
  CLAIMS.forEach((c) => {
    if (c.pattern !== "pta" && c.pattern !== "bundling") return;
    if (daysBetween(c.remitDate, TODAY) < 50) return;
    const exp = r2(expectedLines(c, CANON[c.contractId], ON_ALL).reduce((s, x) => s + (x || 0), 0));
    if (exp - c.paid < 0.01) return;
    if (rr() > 0.55) return;
    const on = addDays(c.remitDate, 14 + Math.floor(rr() * 26));
    if (on > TODAY) return;
    let status = "Submitted", resp = null;
    if (daysBetween(on, TODAY) > 30) { status = rr() < (c.pattern === "pta" ? 0.8 : 0.25) ? "Won" : "Denied"; resp = addDays(on, 16 + Math.floor(rr() * 14)); }
    out[c.id] = { id: "APL-" + n++, status, on, resp };
  });
  return out;
})();

const PATTERN = {
  escalator: { prob: 0.92, short: "Escalator not applied", carc: "CO-45" },
  pta: { prob: 0.74, short: "PTA rate cut applied", carc: "CO-45" },
  bundling: { prob: 0.31, short: "Payer edit on 97530", carc: "CO-97" },
};
function derive(claim, contracts, ruleOn, appeals, provOff) {
  const contract = contracts.find((c) => c.id === claim.contractId) || null;
  const d = { ...claim, contract, status: "no_contract", expected: null, variance: 0, lineExp: [], deadline: null, daysLeft: null, prob: 0, recover: 0, level: "", reason: "", appeal: appeals[claim.id] || null };
  if (!contract) return d;
  if (SCENARIO_OF[contract.id]) { const pr = priceWithProvisions(claim, contract, provOff); d.lineExp = pr.lines; d.expected = pr.final; d.trace = pr; }
  else { const pr = priceLegacy(claim, contract, ruleOn, provOff); d.lineExp = pr.lines; d.expected = r2(pr.lines.reduce((s, x) => s + (x || 0), 0)); if (pr.extra.length) d.trace = pr.trace; }
  const v = r2(d.expected - claim.paid - (claim.pr || 0)); /* visit total: payer paid + patient responsibility */
  d.status = v >= 0.01 ? "underpaid" : "ok";
  d.deadline = addDays(claim.remitDate, contract.disputeDays || 180);
  d.daysLeft = daysBetween(TODAY, d.deadline);
  if (d.status === "underpaid") {
    d.variance = v;
    const p = PATTERN[claim.pattern] || { prob: 0.5 };
    d.prob = d.daysLeft < 0 ? 0 : p.prob;
    d.recover = r2(v * d.prob);
    d.level = d.daysLeft < 0 ? "Closed" : d.prob >= 0.8 ? "High" : d.prob >= 0.5 ? "Medium" : "Low";
    const esc = contract.terms.find((t) => t.ruleKey === "escalator"), pta = contract.terms.find((t) => t.ruleKey === "pta");
    if (claim.pattern === "escalator") d.reason = `Section ${esc ? esc.section : "4.3"} raises the contracted rate ${contract.escalatorPct}% from ${fmtDate(contract.escalatorStart)}. The payer paid the 2025 rate.`;
    else if (claim.pattern === "pta") d.reason = `Contract pays PTA services at 100% of the rate. The payer reduced CQ lines to 85%.`;
    else if (claim.pattern === "bundling") d.reason = "The payer denied 97530 with a bundling edit (CO-97). The contract is silent on bundling, so this is a policy dispute.";
    else if (SCEN_PATTERN[claim.pattern]) d.reason = SCEN_PATTERN[claim.pattern].reason(d, contract);
    else d.reason = "Paid amount is below the contracted rate.";
  }
  return d;
}

/* ---------- AI calls ---------- */
let LAST_AI_ERROR = "";
/* Sample contracts are read from the cached extraction, so loading them never calls the AI. */
let AI_HOLD = 0;
async function callAI(system, content) {
  if (AI_HOLD > 0) throw new Error("Sample contracts use the cached extraction");
  // In this repo the browser never holds an API key: requests go to the serverless function in /api/ai.js
  try {
    const r = await fetch("/api/ai", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model: "claude-sonnet-4-6", max_tokens: 3000, system, messages: [{ role: "user", content }] }),
    });
    if (!r.ok) {
      let m = ""; try { const j = await r.json(); m = typeof j.error === "string" ? j.error : (j.error && j.error.message) || ""; } catch (e) { /* no body */ }
      throw new Error(m || "the AI service answered " + r.status);
    }
    const d = await r.json();
    return (d.content || []).filter((b) => b.type === "text").map((b) => b.text).join("");
  } catch (e) {
    const m = String((e && e.message) || e);
    LAST_AI_ERROR = /failed to fetch|networkerror|load failed|abort/i.test(m) ? "the request was blocked or could not reach the AI service" : m;
    throw e;
  }
}
function parseJSON(t) {
  const c = t.replace(/```json|```/g, "").trim();
  return JSON.parse(c.slice(c.indexOf("{"), c.lastIndexOf("}") + 1));
}
const SYS_PARSE = "You extract structured data from healthcare provider and payer contracts. Reply with minified JSON only. No markdown, no commentary.";
const PROMPT_A = `Extract the compensation structure from this contract. Return JSON with this exact shape: {"contract":{"masterPayer":string,"provider":string,"effectiveStart":"YYYY-MM-DD","effectiveEnd":"YYYY-MM-DD","escalatorPct":number or null,"escalatorStart":"YYYY-MM-DD" or null,"ptaPct":number or null,"disputeDays":number or null},"plans":[{"payer":string,"payerGroup":"Commercial" or "Medicare" or "Medicaid","planType":string,"plan":string,"method":"percent_of_fee_schedule" or "per_visit" or "per_unit","discountPct":number or null,"flatRate":number or null,"maxUnits":number or null,"feeSchedule":"B" or "C" or null,"facilities":string,"states":string,"escalates":boolean,"source":"an exact phrase of 5 to 9 words copied from the contract"}],"feeSchedules":{"B":{"97110":number,"97140":number,"97530":number,"97112":number,"97161":number},"C":{"97110":number,"97140":number,"97530":number,"97112":number,"97161":number}}}. The feeSchedule field is the exhibit letter whose amounts the plan uses. The plan field is the short plan name without the payer prefix, for example Choice PPO.`;
const PROMPT_B = `List the contract terms that adjust or restrict payment: rate increases, modifier rules, state or license requirements, authorization limits and dispute deadlines. Do not list the base payment rates themselves (percent of a fee schedule, flat visit rates, per unit rates), because those are captured separately. Return JSON: {"terms":[{"section":string,"category":"Rate" or "License" or "State" or "Authorization" or "Appeals","summary":"under 15 words","when":"under 14 words, the condition","then":"under 14 words, the action","source":"an exact phrase of 4 to 8 words copied from the contract"}]}. Include at most 6 terms.`;

function validA(a) {
  try {
    if (!a || !Array.isArray(a.plans) || !a.plans.length || !a.contract) return false;
    return a.plans.every((p) => ["percent_of_fee_schedule", "per_visit", "per_unit"].includes(p.method) && /choice|select|senior/i.test(p.plan || "") &&
      (p.method === "per_visit" ? num(p.flatRate) != null : a.feeSchedules && a.feeSchedules[p.feeSchedule] && CPT_LIST.every((c) => num(a.feeSchedules[p.feeSchedule][c]) != null) && (p.method === "per_unit" || num(p.discountPct) != null)));
  } catch (e) { return false; }
}
function normA(a) {
  const c = a.contract;
  return {
    contract: { id: "cascadia", masterPayer: c.masterPayer || "Cascadia Mutual Health", provider: c.provider || "", effectiveStart: c.effectiveStart, effectiveEnd: c.effectiveEnd, escalatorPct: num(c.escalatorPct), escalatorStart: c.escalatorStart || null, ptaPct: num(c.ptaPct), disputeDays: num(c.disputeDays) || 180 },
    plans: a.plans.map((p) => ({ ...p, discountPct: num(p.discountPct), flatRate: num(p.flatRate), maxUnits: num(p.maxUnits), escalates: !!p.escalates })),
    feeSchedules: a.feeSchedules,
  };
}
const validB = (b) => b && Array.isArray(b.terms) && b.terms.length > 0 && b.terms.every((t) => t.section && t.summary);

function computeMarks(text, sources) {
  const marks = [];
  sources.forEach((s, idx) => {
    if (!s) return;
    const low = text.toLowerCase();
    let i = low.indexOf(s.toLowerCase());
    let len = s.length;
    if (i < 0) { const w = s.split(/\s+/).slice(0, 4).join(" "); i = low.indexOf(w.toLowerCase()); len = w.length; }
    if (i >= 0) marks.push({ start: i, end: i + len, idx });
  });
  return marks.sort((a, b) => a.start - b.start).filter((m, k, arr) => k === 0 || m.start >= arr[k - 1].end);
}

/* ---------- small UI ---------- */
const Chip = ({ tone = "", children }) => <span className={"chip " + tone}>{children}</span>;
const Switch = ({ on, onChange, label, disabled }) => (
  <button role="switch" aria-checked={on} aria-label={label} disabled={disabled} className={"sw" + (on ? " on" : "")} onClick={() => onChange(!on)}><span /></button>
);
const levelTone = { High: "moss", Medium: "amber", Low: "grey", Closed: "rust" };

/* ============================================================
   Doc viewer
   ============================================================ */
function resolveAnchor(text, needle, nth = 0, toEol = false) {
  if (!text || !needle) return null;
  const low = text.toLowerCase(); const nd = needle.toLowerCase();
  let i = -1, from = 0;
  for (let k = 0; k <= nth; k++) { i = low.indexOf(nd, from); if (i < 0) break; from = i + nd.length; }
  let len = needle.length;
  if (i < 0 && nth > 0) return resolveAnchor(text, needle, 0, toEol);
  if (i < 0) { const w = needle.split(/\s+/).slice(0, 4).join(" "); i = low.indexOf(w.toLowerCase()); len = w.length; }
  if (i < 0) return null;
  let end = i + len;
  if (toEol) { const nl = text.indexOf("\n", end); end = nl < 0 ? text.length : nl; }
  return { start: i, end };
}

function DocPane({ text, marks = [], activeIdx = -1, shownIdx = [], nonce = 0, title, pdfName, zoom = 100 }) {
  const cont = useRef(null);
  const act = useRef(null);
  useEffect(() => {
    const c = cont.current, m = act.current;
    if (!c || !m) return;
    const top = m.getBoundingClientRect().top - c.getBoundingClientRect().top + c.scrollTop - c.clientHeight / 3;
    if (c.scrollTo) c.scrollTo({ top: Math.max(0, top), behavior: "smooth" }); else c.scrollTop = Math.max(0, top);
  }, [activeIdx, nonce]);
  if (text == null) return (
    <div className="docscroll" ref={cont}><div className="paper pdfcard"><FileText size={28} /><div className="b">{pdfName}</div><div className="muted">PDF sent to Athelas AI for reading. Page preview is not available in this prototype, so selecting a row cannot scroll the document.</div></div></div>
  );
  const parts = []; let pos = 0;
  marks.forEach((m, k) => {
    if (m.start > pos) parts.push(<span key={"t" + k}>{text.slice(pos, m.start)}</span>);
    const shown = shownIdx.includes(m.idx) || m.idx === activeIdx;
    parts.push(<mark key={"m" + k} ref={m.idx === activeIdx ? act : null} className={m.idx === activeIdx ? "hl active" : shown ? "hl" : "hl off"}>{text.slice(m.start, m.end)}</mark>);
    pos = m.end;
  });
  parts.push(<span key="end">{text.slice(pos)}</span>);
  return (
    <div className="docscroll" ref={cont}>
      <div className="paper">{title ? <div className="paper-title">{title}</div> : null}<div className="paper-body" style={{ fontSize: 13 * zoom / 100 }}>{parts}</div></div>
    </div>
  );
}


/* ============================================================
   PDF viewing and reading (pdf.js from cdnjs, loaded on demand)
   ============================================================ */
const PDFJS_VER = "3.11.174";
const PDFJS_URL = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${PDFJS_VER}/pdf.min.js`;
const PDFJS_WORKER = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${PDFJS_VER}/pdf.worker.min.js`;
let pdfjsPromise = null;
function loadPdfJs() {
  if (typeof window === "undefined" || window.__NO_PDFJS__) return Promise.resolve(null);
  if (window.pdfjsLib) {
    if (!window.pdfjsLib.GlobalWorkerOptions.workerSrc) window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER;
    return Promise.resolve(window.pdfjsLib);
  }
  if (!pdfjsPromise) {
    pdfjsPromise = new Promise((resolve) => {
      const s = document.createElement("script");
      s.src = PDFJS_URL; s.async = true;
      const to = setTimeout(() => resolve(null), 9000);
      s.onload = () => { clearTimeout(to); const lib = window.pdfjsLib; if (lib) { if (!lib.GlobalWorkerOptions.workerSrc) lib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER; resolve(lib); } else resolve(null); };
      s.onerror = () => { clearTimeout(to); resolve(null); };
      document.head.appendChild(s);
    }).then((v) => { if (!v) pdfjsPromise = null; return v; });
  }
  return pdfjsPromise;
}
const b64ToBytes = (b) => Uint8Array.from(atob(b), (c) => c.charCodeAt(0));
const normStr = (s) => String(s || "").toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"').replace(/\s+/g, " ").trim();
const firstWords = (s, n) => String(s || "").split(/\s+/).slice(0, n).join(" ");

function lineify(items) {
  const rows = [];
  [...items].filter((i) => i.str.trim()).sort((a, b) => a.y - b.y || a.x - b.x).forEach((it) => {
    const last = rows[rows.length - 1];
    if (last && Math.abs(last.y - it.y) < 3) last.items.push(it); else rows.push({ y: it.y, items: [it] });
  });
  return rows.map((r) => r.items.sort((a, b) => a.x - b.x).map((i) => i.str.trim()).join("  ")).join("\n");
}
async function indexPdf(pdf, onProgress) {
  const pages = [];
  for (let n = 1; n <= pdf.numPages; n++) {
    const page = await pdf.getPage(n);
    const vp = page.getViewport({ scale: 1 });
    const tc = await page.getTextContent();
    const items = [];
    for (const it of tc.items) {
      if (typeof it.str !== "string" || !it.str) continue;
      const t = it.transform; const fh = Math.hypot(t[2], t[3]) || it.height || 10;
      items.push({ str: it.str, x: t[4], y: vp.height - t[5], top: vp.height - t[5] - fh, w: it.width, h: fh });
    }
    let norm = ""; const mi = [], mc = [];
    items.forEach((it, k) => {
      const s = it.str;
      for (let c = 0; c < s.length; c++) {
        let ch = s[c].toLowerCase();
        if (ch === "\u2019" || ch === "\u2018") ch = "'"; else if (ch === "\u201c" || ch === "\u201d") ch = '"'; else if (/\s/.test(ch)) ch = " ";
        if (ch === " " && (norm === "" || norm.endsWith(" "))) continue;
        norm += ch; mi.push(k); mc.push(c);
      }
      if (norm && !norm.endsWith(" ")) { norm += " "; mi.push(k); mc.push(s.length); }
    });
    pages.push({ n, w: vp.width, h: vp.height, items, norm, mi, mc, text: lineify(items) });
    if (onProgress && n % 10 === 0) onProgress(n, pdf.numPages);
  }
  return { pages, hasText: pages.some((p) => p.norm.length > 40) };
}
function spanRects(p, a, b, toEol) {
  const i0 = p.mi[a], i1 = p.mi[Math.max(a, b - 1)];
  const rects = [];
  for (let k = i0; k <= i1; k++) {
    const it = p.items[k]; const len = it.str.length || 1;
    const sc = k === i0 ? p.mc[a] : 0, ec = k === i1 ? Math.min(len, p.mc[Math.max(a, b - 1)] + 1) : len;
    rects.push({ left: it.x + (it.w * sc) / len, top: it.top, width: Math.max(2, (it.w * (ec - sc)) / len), height: it.h });
  }
  if (toEol) {
    const base = p.items[i1];
    for (let k = i1 + 1; k < p.items.length && Math.abs(p.items[k].y - base.y) < 3; k++) { const it = p.items[k]; rects.push({ left: it.x, top: it.top, width: it.w, height: it.h }); }
  }
  return rects;
}
function findInIndex(idx, needle, nth = 0, prefer = null, toEol = false) {
  const nd = normStr(needle);
  if (!idx || !nd) return null;
  const all = idx.pages.map((_, i) => i);
  let order = all;
  if (prefer != null && idx.pages[prefer - 1]) order = [prefer - 1, ...all.filter((i) => i !== prefer - 1)];
  let count = 0;
  for (const pi of order) {
    const p = idx.pages[pi]; let from = 0;
    while (true) {
      const at = p.norm.indexOf(nd, from);
      if (at < 0) break;
      if (count === nth) return { page: p.n, rects: spanRects(p, at, at + nd.length, toEol) };
      count++; from = at + nd.length;
    }
  }
  return null;
}
const RATE_KW = /per diem|case rate|fee schedule|rate schedule|billing codes|reimburse|compensation|per unit|per visit|hcpc|cpt4?\b|revenue codes?|per service date|allowed amount|billed charges/gi;
function stateRange(texts) {
  const heads = [];
  texts.forEach((t, i) => { if (/state compliance addendum/i.test(t.slice(0, 400))) heads.push(i + 1); });
  if (heads.length < 3) return null;
  const start = heads[0], lastHead = heads[heads.length - 1];
  let end = texts.length;
  for (let n = lastHead + 1; n <= texts.length; n++) {
    if (/(^|\n)\s*(commercial health product addendum|medicare advantage product addendum|medical rental products addendum|behavioral health)/i.test(texts[n - 1].slice(0, 500))) { end = n - 1; break; }
  }
  return { start, end: Math.max(end, lastHead) };
}
function rankPages(texts, sr) {
  const rate = [], term = [];
  texts.forEach((t, i) => {
    const n = i + 1;
    if (sr && n >= sr.start && n <= sr.end) return;
    const dollars = (t.match(/\$\s?\d[\d,]*(?:\.\d+)?/g) || []).length, pct = (t.match(/\d+(?:\.\d+)?\s?%/g) || []).length;
    const kw = (t.match(RATE_KW) || []).length;
    if ((dollars >= 5 && kw >= 1) || (pct >= 3 && kw >= 2) || (kw >= 6 && dollars >= 2)) rate.push(n);
    const tk = (t.match(/timely|within \w+ \(?\d+\)? days|terminat|appeal|dispute|escalat|annual increase|renew|initial term|notice|audit|overpayment|authorization/gi) || []).length;
    if (tk >= 4) term.push({ n, score: tk });
  });
  return { rate, term };
}
async function pool(tasks, limit) {
  const out = []; let i = 0;
  await Promise.all(Array.from({ length: Math.min(limit, tasks.length) }, async () => { while (i < tasks.length) { const k = i++; out[k] = await tasks[k](); } }));
  return out;
}
function parseLoose(t) {
  const c = String(t || "").replace(/```json|```/g, "").trim();
  const a = c.indexOf("{");
  if (a < 0) return null;
  try { return JSON.parse(c.slice(a, c.lastIndexOf("}") + 1)); } catch (e) { /* try to salvage a cut-off list */ }
  const i = c.lastIndexOf("],");
  if (i > 0) { try { return JSON.parse(c.slice(a, i + 1) + "]}"); } catch (e2) { /* give up */ }
  }
  return null;
}
const SYS_GEN = "You extract structured data from healthcare payer and provider contracts. Reply with minified JSON only. No markdown, no commentary. Copy phrases exactly as they appear in the text.";
const P_HEADER = `Read the opening pages of this contract. Return JSON: {"masterPayer":string,"provider":string,"effectiveStart":"YYYY-MM-DD" or null,"effectiveEnd":"YYYY-MM-DD" or null,"products":[string],"disputeDays":number or null,"filingDays":number or null}. masterPayer is the payer organization or brand, provider is the contracting provider group or facility, products are the lines of business covered, filingDays is the timely filing limit in days, disputeDays is the window in days to dispute a payment.`;
const P_RATES = `This is one page of a contract. If it contains payment rates, return JSON: {"sched":string or null,"rows":[[service,codes,method,amount,pct,basis,year,product,src]]}. sched is the rate schedule title on the page. service is the service name. codes is the billing codes as written, shortened to 60 characters, or null. method is one of case_rate, per_diem, per_code, per_unit, per_visit, percent_of_fee_schedule, percent_of_billed_charges, other. amount is a dollar number or null. pct is a percent number or null. basis is the named fee schedule a percentage applies to, or null. year is the rate year as an integer if the page says Year 1, 2 or 3, else null. product is the product or line of business, or "All Products". src is an exact phrase of 3 to 8 words copied from the page that identifies the row. Return at most 22 rows. If the page has no rates return {"sched":null,"rows":[]}.`;
const P_TERMS = `These are pages of a contract. Return JSON: {"terms":[[section,category,summary,src]]}. List terms about timely filing, payment disputes and appeals, term and termination, renewal, rate changes or escalators, license or state rules, authorization, audits and overpayments. category is one of Filing, Appeals, Termination, Rate, License, State, Authorization, Audit, Other. summary is under 18 words and includes any number of days. src is an exact phrase of 4 to 8 words copied from the text. At most 6 terms.`;
/* The two generic sample contracts keep a saved extraction, so the demo never dead-ends when the AI is unreachable.
   Real uploads never use this: if the AI is down for them, the app says so. */
const OFFLINE_SAMPLES = [
  { id: "northwind", match: (x) => /northwind health plan/i.test(x) && /exhibit a/i.test(x), marker: "EXHIBIT A. NORTHWIND RATES", sched: "Exhibit A. Northwind rates (Year 1)",
    header: { masterPayer: "Northwind Health Plan", provider: "Ridgeline Physical Therapy Group", effectiveStart: "2025-07-01", effectiveEnd: "2028-06-30", products: ["Northwind PPO", "Northwind EPO"], disputeDays: 120, filingDays: 90 },
    rows: [["Therapeutic exercise", "97110", "per_unit", 38.5, null, null, 1, "All Products", "CPT 97110 Therapeutic exercise, per unit"], ["Manual therapy", "97140", "per_unit", 36.2, null, null, 1, "All Products", "CPT 97140 Manual therapy, per unit"], ["Therapeutic activities", "97530", "per_unit", 41.8, null, null, 1, "All Products", "CPT 97530 Therapeutic activities, per unit"], ["Neuromuscular re-education", "97112", "per_unit", 40.1, null, null, 1, "All Products", "CPT 97112 Neuromuscular re-education, per unit"], ["Physical therapy evaluation, low complexity", "97161", "per_visit", 118, null, null, 1, "All Products", "CPT 97161 Physical therapy evaluation, low complexity"], ["Physical therapy evaluation, moderate complexity", "97162", "per_visit", 132, null, null, 1, "All Products", "CPT 97162 Physical therapy evaluation, moderate complexity"], ["Outpatient therapy", null, "percent_of_fee_schedule", null, 85, "Northwind Standard Fee Schedule", 1, "All Products", "85% of the Northwind Standard Fee Schedule"]],
    terms: [["2.2", "Rate", "Rates in Exhibit A increase by 3% on July 1 of each contract year after the first.", "increase by 3% on July 1"], ["2.3", "License", "Services by a PTA billed with modifier CQ are paid at 85% of the Exhibit A rate.", "billed with modifier CQ are paid at 85%"], ["3.1", "Filing", "Claims must be submitted within 90 days of the date of service.", "submit each claim within 90 days"], ["3.2", "Appeals", "Payment disputes must be made in writing within 120 days of the remittance date.", "dispute a payment in writing within 120 days"], ["4.1", "Authorization", "Authorization is required beginning with visit 21 in each plan year.", "Authorization is required beginning with visit 21"], ["5.1", "Termination", "Either party may terminate without cause with 90 days written notice.", "terminate this Agreement without cause with 90 days"]] },
  { id: "harbor", match: (x) => /harbor state health partners/i.test(x) && /schedule 1/i.test(x), marker: "SCHEDULE 1. HARBOR MEDICAID RATES", sched: "Schedule 1. Harbor Medicaid rates (Year 1)",
    header: { masterPayer: "Harbor State Health Partners", provider: "Ridgeline Physical Therapy Group", effectiveStart: "2026-01-01", effectiveEnd: "2026-12-31", products: ["Harbor Medicaid"], disputeDays: 60, filingDays: 365 },
    rows: [["Therapeutic exercise", "97110", "per_unit", 19.8, null, null, 1, "All Products", "CPT 97110 Therapeutic exercise, per unit"], ["Manual therapy", "97140", "per_unit", 18.9, null, null, 1, "All Products", "CPT 97140 Manual therapy, per unit"], ["Therapeutic activities", "97530", "per_unit", 22.6, null, null, 1, "All Products", "CPT 97530 Therapeutic activities, per unit"], ["Neuromuscular re-education", "97112", "per_unit", 21.7, null, null, 1, "All Products", "CPT 97112 Neuromuscular re-education, per unit"], ["Physical therapy evaluation", "97161", "per_visit", 62, null, null, 1, "All Products", "CPT 97161 Physical therapy evaluation, per visit"]],
    terms: [["2.3", "License", "Services by a PTA are paid at 100% of the Schedule 1 rate.", "physical therapist assistant are paid at 100%"], ["3.1", "Filing", "Claims must be filed within 365 days of the date of service.", "filed within 365 days of the date"], ["3.2", "Appeals", "Payment appeals must be filed within 60 days of the remittance date.", "payment appeal within 60 days of the remittance"], ["4.1", "Authorization", "Prior authorization is required beyond the 24 visit annual limit.", "Prior authorization is required for visits beyond"], ["5.1", "Termination", "Either party may terminate without cause with 60 days written notice.", "terminate this Addendum without cause with 60 days"]] },
];
const offlineFor = (pageTexts) => { const all = pageTexts.join("\n"); return OFFLINE_SAMPLES.find((s) => s.match(all)) || null; };
const GEN_METHODS = ["case_rate", "per_diem", "per_code", "per_unit", "per_visit", "percent_of_fee_schedule", "percent_of_billed_charges", "other"];
const groupOf = (s) => (/medicare/i.test(s || "") ? "Medicare" : /medicaid/i.test(s || "") ? "Medicaid" : /all products/i.test(s || "") ? "All" : "Commercial");
const unitSuffix = (r) => ({ per_visit: "per visit", per_diem: "per diem", case_rate: "per case", per_code: "per code per day" }[r.method] || "per unit");
function rowFrom(a, sched, page) {
  if (!Array.isArray(a) || !a[0]) return null;
  const [service, codes, method, amount, pct, basis, year, product, src] = a;
  return { service: String(service), codes: codes ? String(codes) : null, method: GEN_METHODS.includes(method) ? method : "other", amount: num(amount), pct: num(pct), basis: basis ? String(basis) : null, year: num(year), product: product ? String(product) : "All Products", src: src ? String(src) : String(service), sched: sched || null, page };
}
function buildGeneric(g, s) {
  const h = g.header || {};
  const hash = String(s.name || "x").split("").reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 100000, 7) + (s.size || 0);
  const id = slug(h.masterPayer || "contract") + "-" + (hash % 10000);
  const c = {
    id, kind: "generic", masterPayer: h.masterPayer || "Unknown payer", provider: h.provider || "", effectiveStart: h.effectiveStart || null, effectiveEnd: h.effectiveEnd || null,
    escalatorPct: null, escalatorStart: null, ptaPct: null, disputeDays: num(h.disputeDays) || 180, filingDays: num(h.filingDays), file: s.name, uploaded: "Today", bytes: s.bytes || null, meta: g.meta,
  };
  c.number = "CTR-" + String(c.effectiveStart || "2026").slice(0, 4) + "-" + String(100 + (hash % 900)).padStart(4, "0");
  c.rows = g.rows.map((r, i) => ({
    id: `${id}-r${i}`, contractId: id, payer: c.masterPayer, payerGroup: groupOf(r.product), planType: r.sched || "Rate schedule", plan: r.product, svc: r.service, cpt: r.codes || "n/a",
    method: r.method, base: null, discount: r.pct, flat: r.amount, basis: r.basis, facility: "All facilities", state: "All", units: unitSuffix(r), apptType: "All", year: r.year,
    start: c.effectiveStart, end: c.effectiveEnd, escalates: false, source: r.src, page: r.page,
  }));
  c.plans = [...new Set(c.rows.map((r) => r.plan))].map((p) => ({ payer: c.masterPayer, payerGroup: groupOf(p), planType: "", plan: p, method: "multiple", source: "" }));
  c.terms = g.terms.map((t, i) => ({ id: `${id}-t${i}`, section: t.section, category: t.category, summary: t.summary, source: t.src, page: t.page, ruleKey: null }));
  return c;
}
function qaGeneric(c) {
  const m = c.meta, checks = [], reviews = [];
  const years = [...new Set(c.rows.map((r) => r.year).filter((y) => y != null))].sort().join(", ");
  const prods = [...new Set(c.rows.map((r) => r.plan))];
  checks.push({ id: "h", label: "Payer and provider", detail: `${c.masterPayer}${c.provider ? ", contracting with " + c.provider : ""}, ${prods.length} product${prods.length === 1 ? "" : "s"}`, ok: c.masterPayer !== "Unknown payer", anchor: { needle: c.masterPayer, nth: 0, page: 1 } });
  checks.push({ id: "r", label: "Rates found", detail: `${c.rows.length} rate rows${years ? ", rate years " + years : ""}`, ok: c.rows.length > 0 });
  checks.push({ id: "d", label: "Effective dates", detail: c.effectiveStart ? `${fmtDate(c.effectiveStart)}${c.effectiveEnd ? " to " + fmtDate(c.effectiveEnd) : ", no end date stated"}` : "No effective date found in the opening pages", ok: !!c.effectiveStart, anchor: { needle: "Effective Date", nth: 0, page: 1 } });
  if (m.failedRate.length) checks.push({ id: "f", label: "Pages that could not be read", detail: `Page${m.failedRate.length > 1 ? "s" : ""} ${m.failedRate.slice(0, 12).join(", ")}`, ok: false, action: { label: "Read again" } });
  const unread = m.rateCands.length - m.readRate.length;
  if (unread > 0) reviews.push({ id: "cov", label: `Rates read from ${m.readRate.length} of ${m.rateCands.length} rate pages`, detail: `The other ${unread} pages may hold more years or services. Read them before relying on these rates.`, anchor: null, action: { label: `Read ${Math.min(8, unread)} more` } });
  const bases = {};
  c.rows.forEach((r) => { if (r.method === "percent_of_fee_schedule" && r.base == null && r.basis) { (bases[r.basis] = bases[r.basis] || { n: 0, r }).n++; } });
  Object.entries(bases).slice(0, 5).forEach(([b, v]) => reviews.push({ id: "b" + slug(b), label: `Fee schedule not in this document: ${b}`, detail: `${v.n} rows are paid as a percent of it, so expected allowed cannot be calculated until it is loaded.`, anchor: { needle: v.r.source, nth: 0, page: v.r.page } }));
  if (m.stateAddenda > 0) reviews.push({ id: "st", label: `State addenda not read (${m.stateAddenda} pages)`, detail: "State addenda can override the terms and rates for those states.", anchor: null });
  return { checks, reviews };
}
function usePdfView(bytes) {
  const [v, setV] = useState({ status: bytes ? "loading" : "none" });
  useEffect(() => {
    let dead = false, doc = null;
    if (!bytes) { setV({ status: "none" }); return; }
    (async () => {
      const lib = await loadPdfJs();
      if (!lib) { if (!dead) setV({ status: "none" }); return; }
      try { doc = await lib.getDocument({ data: bytes.slice(0) }).promise; const index = await indexPdf(doc); if (!dead) setV({ status: "ready", pdf: doc, index }); } catch (e) { if (!dead) setV({ status: "none" }); }
    })();
    return () => { dead = true; if (doc && doc.destroy) { try { doc.destroy(); } catch (e) { /* ignore */ } } };
  }, [bytes]);
  return v;
}
function useWidth(ref) {
  const [w, setW] = useState(560);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => setW(el.clientWidth || 560));
    ro.observe(el); setW(el.clientWidth || 560);
    return () => ro.disconnect();
  }, []);
  return w;
}
const PageBox = React.memo(function PageBox({ n, pdf, w, h, scale, rootRef, rects }) {
  const wrap = useRef(null), canvas = useRef(null), task = useRef(null), on = useRef(false);
  useEffect(() => {
    const root = rootRef.current, el = wrap.current;
    if (!root || !el || typeof IntersectionObserver === "undefined") return;
    let dead = false;
    async function draw() {
      if (on.current) return; on.current = true;
      try {
        const page = await pdf.getPage(n); if (dead || !on.current) return;
        const dpr = window.devicePixelRatio || 1; const vp = page.getViewport({ scale: scale * dpr }); const c = canvas.current; if (!c) return;
        c.width = vp.width; c.height = vp.height; c.style.width = w * scale + "px"; c.style.height = h * scale + "px";
        task.current = page.render({ canvasContext: c.getContext("2d"), viewport: vp }); await task.current.promise;
      } catch (e) { /* cancelled */ }
    }
    function undraw() { on.current = false; if (task.current) { try { task.current.cancel(); } catch (e) { /* ignore */ } } const c = canvas.current; if (c) { c.width = 1; c.height = 1; } }
    const io = new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? draw() : undraw())), { root, rootMargin: "1400px 0px" });
    io.observe(el);
    return () => { dead = true; io.disconnect(); undraw(); };
  }, [scale, pdf, n]);
  return (
    <div ref={wrap} className="pdfpage" data-page={n} style={{ width: w * scale, height: h * scale }}>
      <canvas ref={canvas} />
      {rects.map((r, i) => <div key={i} className={"pdfhl" + (r.strong ? " strong" : "")} style={{ left: r.left * scale, top: r.top * scale, width: r.width * scale, height: r.height * scale }} />)}
    </div>
  );
});
function PdfPane({ pdf, index, rectsByPage, focusPage, nonce = 0, zoom = 100, contRef, onPage, jump }) {
  const own = useRef(null);
  const cont = contRef || own;
  const width = useWidth(cont);
  const maxW = Math.max(...index.pages.map((p) => p.w), 100);
  const scale = Math.max(0.4, Math.min(3, ((width - 32) / maxW) * (zoom / 100)));
  const offsets = useMemo(() => { let y = 12; return index.pages.map((p) => { const top = y; y += p.h * scale + 12; return top; }); }, [index, scale]);
  const last = useRef(1);
  const scrollTo = (top) => { const c = cont.current; if (!c) return; const far = Math.abs(top - c.scrollTop) > 2500; if (c.scrollTo) c.scrollTo({ top: Math.max(0, top), behavior: far ? "auto" : "smooth" }); else c.scrollTop = Math.max(0, top); };
  const onScroll = () => {
    const c = cont.current; if (!onPage || !c) return;
    const y = c.scrollTop + c.clientHeight / 3; let lo = 0, hi = offsets.length - 1;
    while (lo < hi) { const m = (lo + hi + 1) >> 1; if (offsets[m] <= y) lo = m; else hi = m - 1; }
    if (lo + 1 !== last.current) { last.current = lo + 1; onPage(lo + 1); }
  };
  useEffect(() => {
    if (!focusPage || !cont.current) return;
    const strong = (rectsByPage[focusPage] || []).filter((r) => r.strong);
    const y = strong.length ? Math.min(...strong.map((r) => r.top)) * scale : 0;
    scrollTo(offsets[focusPage - 1] + y - cont.current.clientHeight / 3);
  }, [focusPage, nonce]);
  useEffect(() => { if (jump && offsets[jump.page - 1] != null) scrollTo(offsets[jump.page - 1] - 12); }, [jump]);
  return (
    <div className="pdfscroll" ref={cont} onScroll={onScroll}>
      <div className="pdfpages">
        {index.pages.map((p) => <PageBox key={p.n} n={p.n} pdf={pdf} w={p.w} h={p.h} scale={scale} rootRef={cont} rects={rectsByPage[p.n] || []} />)}
      </div>
    </div>
  );
}
function rectsFromHits(softHits, strongHit) {
  const out = {};
  (softHits || []).forEach((h) => { (out[h.page] = out[h.page] || []).push(...h.rects.map((r) => ({ ...r, strong: false }))); });
  if (strongHit) (out[strongHit.page] = out[strongHit.page] || []).push(...strongHit.rects.map((r) => ({ ...r, strong: true })));
  return out;
}

/* ============================================================
   Rates table
   ============================================================ */
function RatesTable({ rows, contractMap, ruleOn, onRow, activeId, compact }) {
  return (
    <div className="tblwrap">
      <table className={"tbl" + (compact ? " compact" : "")}>
        <thead><tr>{COLS.map(([k, l]) => <th key={k} className={RIGHT[k] ? "r" : ""}>{l}</th>)}</tr></thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} className={"clickrow" + (activeId === r.id ? " active" : "")} onClick={() => onRow && onRow(r)} tabIndex={0} onKeyDown={(e) => e.key === "Enter" && onRow && onRow(r)}>
              {COLS.map(([k]) => <td key={k} className={RIGHT[k] ? "r" : ""}>{CELLS[k](r, contractMap[r.contractId], ruleOn)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ============================================================
   Upload and extraction flow
   ============================================================ */
/* Each reading step stays on screen at least this long, so viewers can follow what is extracted. */
const PACE = 800;
const STAGES = ["Reading the document", "Identifying payer hierarchy", "Extracting rate methodology", "Reading fee schedule exhibits", "Flagging terms and state rules"];

function qaFor(contract, has) {
  const checks = [], reviews = [];
  const payers = [...new Set(contract.plans.map((p) => p.payer))];
  checks.push({ id: "h", label: "Payer hierarchy", detail: `${contract.masterPayer}, ${payers.length} payer line${payers.length > 1 ? "s" : ""}, ${contract.plans.length} plans`, ok: true, anchor: { needle: contract.masterPayer, nth: 0 } });
  const missing = [];
  contract.plans.forEach((p) => { if (p.method !== "per_visit") CPT_LIST.forEach((c) => { const r = contract.rows.find((x) => x.plan === p.plan && x.cpt === c); if (!r || r.base == null) missing.push(p.plan + " " + c); }); });
  checks.push({ id: "f", label: "Fee schedule load", detail: missing.length ? "Missing: " + missing.join(", ") : `All ${CPT_LIST.length} CPT codes present for every fee schedule plan`, ok: !missing.length, anchor: { needle: "Exhibit B. ", nth: 0 } });
  const odd = contract.plans.filter((p) => (p.method === "percent_of_fee_schedule" && (p.discountPct < 50 || p.discountPct > 130)) || (p.method === "per_visit" && (p.flatRate < 30 || p.flatRate > 150)));
  checks.push({ id: "p", label: "Rate range check", detail: odd.length ? "Outside expected range: " + odd.map((p) => p.plan).join(", ") : "All rates fall inside the expected range for outpatient PT", ok: !odd.length, anchor: { needle: (odd[0] || contract.plans[0]).source, nth: 0 } });
  checks.push({ id: "d", label: "Effective dates", detail: `${fmtDate(contract.effectiveStart)} to ${fmtDate(contract.effectiveEnd)}`, ok: !!contract.effectiveStart && !!contract.effectiveEnd && contract.effectiveEnd > contract.effectiveStart, anchor: { needle: "Effective Date", nth: 0 } });
  contract.plans.forEach((p) => {
    if (p.method === "per_visit") reviews.push({ id: "v" + p.plan, label: `${p.plan}: flat visit rate`, detail: `Athelas AI read ${fmt(p.flatRate)} per visit with a ${p.maxUnits || 4} unit cap. Confirm it replaces per-unit rates.`, anchor: { needle: p.source, nth: 0 } });
    else if (has && p.source && !has(p.source)) reviews.push({ id: "s" + p.plan, label: `${p.plan}: source passage not found`, detail: "The quoted source could not be located in the document. Verify the rate by hand.", anchor: null });
  });
  return { checks, reviews };
}

const STEP_NAMES = ["Upload", "Review and publish"];
const GEN_STEPS = ["Opening the PDF", "Reading the text on every page", "Finding the rate and term pages", "Reading the contract header", "Reading rate pages", "Reading terms and notice periods"];
const isRuleable = (t) => !!(t.when && t.then) && ["Rate", "License", "State", "Authorization"].includes(t.category) && (t.category !== "Rate" || !!t.ruleKey);
const ruleIsOn = (c, t, ruleOn, created) => (t.ruleKey ? !!ruleOn[c.id + ":" + t.ruleKey] : !!created[t.id]);
const ruleIds = (c) => c.terms.filter(isRuleable).map((t) => t.id);
function ruleEffect(c, t) {
  const mine = CLAIMS.filter((x) => x.contractId === c.id);
  if (t.ruleKey === "escalator") { const plans = new Set(c.rows.filter((r) => r.escalates).map((r) => r.plan)); const n = mine.filter((x) => plans.has(x.plan) && c.escalatorStart && x.dos >= c.escalatorStart).length; return `Changes expected allowed on ${n} claims with service dates from ${fmtDate(c.escalatorStart)}. Without it, those payments look correct when they are not.`; }
  if (t.ruleKey === "pta") { const n = mine.filter((x) => x.lines.some((l) => l.cq)).length; return `Changes expected allowed on ${n} claims with a PTA. Without it, valid ${c.ptaPct}% payments would look underpaid.`; }
  if (t.category === "State") return `Applies in claim edits to ${mine.filter((x) => x.state === "MA").length} Massachusetts claims.`;
  if (t.category === "Authorization") return "Applies in scheduling and authorization for Select HMO visits.";
  return "";
}
const sentence = (s) => { const x = String(s || "").trim().replace(/\.$/, ""); return x ? x.charAt(0).toUpperCase() + x.slice(1) : x; };
/* Manual provision editing in the contract review (no AI). Opens in the third column next to a tab back to the contract PDF. */
const specFromTerm = (t, c) => {
  if (t.calcSpec) return { conds: t.calcSpec.conds.map((x) => ({ ...x })), match: t.calcSpec.match || "ALL", calc: { kind: t.calcSpec.calc.kind, value: String(t.calcSpec.calc.value ?? "") } };
  const tr = termAsRule(t, c, 0);
  const calc = { kind: tr.calc.kind, value: String(tr.calc.value ?? "") };
  const conds = tr.conds.filter((x) => x.field !== "Plan").map((x) => ({ ...x }));
  /* bring over the condition that the wording implies, so editing keeps it */
  if (calc.kind === "mod" && !conds.some((x) => x.field === "Modifier")) conds.push({ field: "Modifier", op: "is any of", value: "CQ, CO" });
  if (calc.kind === "esc" && c.escalatorStart && !conds.some((x) => x.field === "Date of service")) conds.push({ field: "Date of service", op: "is on or after", value: c.escalatorStart });
  return { conds, match: "ALL", calc };
};
function ProvEditPanel({ term, contract, onChange, onSave, onCancel }) {
  const spec = specFromTerm(term, contract);
  const write = (next, extra = {}) => {
    const r = { conds: next.conds, match: next.match, calc: next.calc, scope: contract.id, type: "provisions" };
    const sn = ruleSentence(r, [contract]);
    onChange({ calcSpec: { match: next.match, conds: next.conds.filter((x) => x.field && x.op), calc: { kind: next.calc.kind, value: Number(next.calc.value) || 0 } }, when: sn.when, then: sn.then, category: next.calc.kind === "appeal" ? "Appeals" : "Rate", ...extra });
  };
  const setCond = (i, patch) => write({ ...spec, conds: spec.conds.map((x, k) => (k === i ? { ...x, ...patch } : x)) });
  const k = CALC_KINDS.find((x) => x[0] === spec.calc.kind);
  return (
    <div className="pe">
      <div className="pe-b">
        <div className="fxg">
          <DsField label="Name" value={term.title || ruleTitle(contract, term)} onChange={(v) => onChange({ title: v })} />
          {isPricingTerm(term) ? (() => { const order = pricingOrder(contract); const pos = order.findIndex((x) => x.id === term.id); return <DsField label="Priority" value={String(term.priority ?? pos)} onChange={(v) => { const n = v.replace(/[^\d]/g, ""); onChange({ priority: n === "" ? 0 : Number(n) }); }} helper={order.length > 1 ? `Runs ${pos + 1} of ${order.length}${pos > 0 ? ", after " + provName(order[pos - 1], contract) : ""}. Lower runs first.` : "Lower runs first."} />; })() : <DsField label="Priority" value="Not needed" disabled helper="It does not change the amount, so it has no run order." />}
        </div>
        <DsField label="Explanation of provision" type="area" rows={3} value={term.summary || ""} onChange={(v) => onChange({ summary: v })} />
        <div className="pe-h">Conditions</div>
        <div className="pb-if"><span>If</span><span className="seg sm" role="group" aria-label="Match">{["ALL", "ANY"].map((m) => <button key={m} type="button" className={spec.match === m ? "on" : ""} aria-pressed={spec.match === m} onClick={() => write({ ...spec, match: m })}>{m}</button>)}</span><span>conditions are satisfied</span></div>
        <div className="muted small">Always limited to {contract.masterPayer} plans.</div>
        {spec.conds.map((x, i) => (
          <div key={i} className="pe-cr">
            <DsField label="Condition" type="select" value={x.field} onChange={(v) => setCond(i, { field: v })} options={[["", "Choose a field"], ...COND_FIELDS.provisions.map((f) => [f, f])]} />
            <DsField label="Operator" type="select" value={x.op} disabled={!x.field} onChange={(v) => setCond(i, { op: v })} options={[["", "Choose"], ...COND_OPS.map((o) => [o, o])]} />
            <DsField label="Value" value={x.value} disabled={!x.op} onChange={(v) => setCond(i, { value: v })} />
            <button className="icon" aria-label={"Delete condition " + (i + 1)} onClick={() => write({ ...spec, conds: spec.conds.filter((_, j) => j !== i) })}><Trash2 size={16} /></button>
          </div>
        ))}
        <DsBtn kind="tertiary" className="pe-add" prefix={<Plus size={16} />} onClick={() => write({ ...spec, conds: [...spec.conds, { field: "", op: "", value: "" }] })}>Condition</DsBtn>
        {isPricingTerm(term) || term.category === "Appeals" ? (<>
        <div className="pe-h">Calculation</div>
        <div className="fxg">
          <DsField label="Calculation" type="select" value={spec.calc.kind} onChange={(v) => write({ ...spec, calc: { ...spec.calc, kind: v } })} options={CALC_KINDS.map((x) => [x[0], x[1]])} />
          <DsField label={"Value (" + (k ? k[2] : "") + ")"} value={spec.calc.value} onChange={(v) => write({ ...spec, calc: { ...spec.calc, value: v.replace(/[^\d.]/g, "") } })} />
        </div>
        </>) : <><div className="pe-h">Calculation</div><div className="muted small">This provision checks or holds claims. It does not change the amount.</div></>}
        <div className="pe-h">Effective dates</div>
        <EffDates noLabel t={term} contract={contract} onChange={onChange} />
      </div>
      <div className="pe-f"><span className="muted small grow">Changes show on the card as you type.</span><DsBtn kind="tertiary" onClick={onCancel}>Cancel</DsBtn><DsBtn kind="primary" onClick={onSave}>Save</DsBtn></div>
    </div>
  );
}

function ruleTitle(c, t) {
  if (t.title) return t.title;
  if (t.ruleKey === "escalator") return `Apply the ${c.escalatorPct}% annual escalator`;
  if (t.ruleKey === "pta") return `Pay PTA services at ${c.ptaPct}% of the rate`;
  if (t.category === "State") return "Check the state requirement on each claim line";
  if (t.category === "Authorization") return "Require authorization at the visit limit";
  const s = sentence(t.summary); return s.length > 72 ? s.slice(0, 69).trim() + "..." : s;
}
const SAMPLES = [
  { name: "Cascadia_Participation_Agreement_2025.pdf", size: 4509, b64: SAMPLE_PDF_B64, main: true },
  { name: "Northwind_Provider_Agreement_2025.pdf", size: 3413, b64: SAMPLE_PDF_NW },
  { name: "Harbor_Medicaid_Addendum_2026.pdf", size: 3301, b64: SAMPLE_PDF_HB },
];
let itemSeq = 0;
const mkItem = (f) => ({ id: "f" + ++itemSeq + "-" + Date.now(), name: f.name, size: f.size || 0, bytes: f.bytes || null, text: f.text != null ? f.text : null, sample: !!f.sample, status: "queued", steps: [], stage: 0, viewer: null, result: null, error: null, accepted: {}, rules: {}, more: false });

function Disclosure({ title, count, open, onToggle, children }) {
  return (
    <div className="disc">
      <div className="disc-h">
        <button className="icon" aria-label={(open ? "Collapse " : "Expand ") + title} aria-expanded={open} onClick={onToggle}>{open ? <ChevronUp size={18} /> : <ChevronDown size={18} />}</button>
        <button className="disc-t" onClick={onToggle}>{title}</button>
        <span className="tagc">{count}</span>
      </div>
      {open && <div className="disc-b">{children}</div>}
    </div>
  );
}

function PdfReader({ item, rectsByPage, focusPage, nonce }) {
  const { pdf, index } = item.viewer;
  const ZOOMS = [50, 75, 100, 125, 150, 200];
  const [zoom, setZoom] = useState(100);
  const [page, setPage] = useState(1);
  const [pin, setPin] = useState("1");
  const [jump, setJump] = useState(null);
  const [thumbs, setThumbs] = useState(false);
  const cont = useRef(null), wrap = useRef(null);
  useEffect(() => setPin(String(page)), [page]);
  const go = (n) => { const p = Math.max(1, Math.min(index.pages.length, n || 1)); setJump({ page: p, nonce: Date.now() }); };
  const step = (d) => { const i = ZOOMS.indexOf(zoom); setZoom(ZOOMS[Math.max(0, Math.min(ZOOMS.length - 1, (i < 0 ? 2 : i) + d))]); };
  const blobUrl = () => URL.createObjectURL(new Blob([item.bytes], { type: "application/pdf" }));
  const download = () => { if (!item.bytes) return; const url = blobUrl(); const a = document.createElement("a"); a.href = url; a.download = item.name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 3000); };
  const print = () => { if (!item.bytes) return; const w = window.open(blobUrl(), "_blank"); if (w && w.addEventListener) w.addEventListener("load", () => { try { w.print(); } catch (e) { /* ignore */ } }); };
  const full = () => { const el = wrap.current; if (el && el.requestFullscreen) el.requestFullscreen().catch(() => {}); };
  return (
    <div className="reader" ref={wrap}>
      <div className="rdbar">
        <button className={"icon" + (thumbs ? " sel" : "")} aria-label="Page list" aria-pressed={thumbs} onClick={() => setThumbs(!thumbs)}><PanelLeft size={18} /></button>
        <span className="vsep" />
        <label className="rdpage"><span className="b">Page</span>
          <input aria-label="Page number" value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))} onKeyDown={(e) => e.key === "Enter" && go(parseInt(pin, 10))} onBlur={() => setPin(String(page))} />
          <span className="b">/{index.pages.length}</span></label>
        <span className="vsep" />
        <button className="icon" aria-label="Download" onClick={download}><Download size={18} /></button>
        <button className="icon" aria-label="Print" onClick={print}><Printer size={18} /></button>
        <button className="icon" aria-label="Full screen" onClick={full}><Maximize2 size={18} /></button>
        <span className="vsep" />
        <button className="icon" aria-label="Zoom out" onClick={() => step(-1)}><ZoomOut size={18} /></button>
        <select className="zsel" aria-label="Zoom" value={zoom} onChange={(e) => setZoom(Number(e.target.value))}>{ZOOMS.map((z) => <option key={z} value={z}>{z}%</option>)}</select>
        <button className="icon" aria-label="Zoom in" onClick={() => step(1)}><ZoomIn size={18} /></button>
      </div>
      <div className="rdbody">
        {thumbs && <div className="thumbs" aria-label="Pages">{index.pages.map((p) => <button key={p.n} className={"thumb" + (page === p.n ? " on" : "")} onClick={() => go(p.n)}>{p.n}</button>)}</div>}
        <PdfPane pdf={pdf} index={index} rectsByPage={rectsByPage} focusPage={focusPage} nonce={nonce} zoom={zoom} contRef={cont} onPage={setPage} jump={jump} />
      </div>
    </div>
  );
}

/* ---------- Contract review (Add Contract, column 2) ----------
   Mirrors the Round 4 review column: incomplete-fields banner, Contract details, Extracted fee schedule rates
   and Contract provisions with If / Then and math. Edits live on the item and are applied when publishing. */
let VOL = null;
function volumeOf(plan, cpt) {
  if (!VOL) { VOL = {}; CLAIMS.forEach((c) => { const p = (VOL[c.plan] = VOL[c.plan] || { visits: 0 }); p.visits++; c.lines.forEach((l) => { p[l.cpt] = (p[l.cpt] || 0) + l.units; }); }); }
  const p = VOL[plan]; if (!p) return null;
  return cpt === "All PT codes" ? p.visits : p[cpt] || 0;
}
function applyEdits(c, e) {
  if (!e) return c;
  const n = { ...c };
  if (e.payer) n.masterPayer = e.payer;
  if (e.start) n.effectiveStart = e.start;
  if (e.end) n.effectiveEnd = e.end;
  const re = e.rates || {};
  n.rows = [...c.rows, ...(e.added || [])].map((r) => {
    const x = re[r.id]; let o = { ...r, start: n.effectiveStart, end: n.effectiveEnd };
    if (!x) return o;
    if (x.locality != null) o.state = x.locality;
    if (x.discount != null) o.discount = Number(x.discount);
    if (x.rate != null) { if (o.method === "per_visit") o.flat = Number(x.rate); else o.base = Number(x.rate); }
    if (x.cpt != null) { o.cpt = x.cpt; o.svc = CPT[x.cpt] || x.cpt; }
    return o;
  }).filter((r) => !(e.removedRows || {})[r.id]);
  const te = e.terms || {};
  n.terms = [...c.terms, ...(e.addTerms || [])].filter((t) => !(e.removedTerms || {})[t.id]).map((t) => (te[t.id] ? { ...t, ...te[t.id] } : t));
  return n;
}
const facsOf = (c) => { const ps = c.plans || []; if (!ps.length || ps.some((p) => !p.facilities || /all/i.test(p.facilities))) return ["All facilities"]; return [...new Set(ps.flatMap((p) => p.facilities.split(/,\s*/)))]; };
const pctIn = (s) => { const m = String(s || "").match(/(\d+(?:\.\d+)?)\s*%/); return m ? Number(m[1]) : null; };
function mathOf(c, t, base) {
  const txt = `${t.summary} ${t.when} ${t.then}`;
  const B = base != null ? fmt(base) + " / unit" : "the contracted rate";
  if (t.ruleKey === "escalator" || /\b(rise|increase)s?\b/i.test(txt)) {
    const p = pctIn(t.then) || pctIn(t.summary) || c.escalatorPct || 2.5;
    return { lead: ["Compound ", "Base rate", " by the ", "Annual escalator", " on each contract anniversary."], f: "f(n) = Base rate × (1 + Annual escalator) ^ n", where: `Base rate = ${B}, Annual escalator = ${p}% (${(p / 100).toFixed(3)}), Years since the first increase (n) = ${c.escalatorStart ? "from " + fmtDate(c.escalatorStart) : "per contract year"}` };
  }
  if (t.ruleKey === "pta" || /\bCQ\b|\bPTA\b/.test(txt)) {
    const p = pctIn(t.then) || (c.ptaPct != null ? c.ptaPct : pctIn(t.summary)) || 85;
    return { lead: ["When ", "Modifier CQ/CO", " is present on the claim line, pay ", `${p}%`, " of the ", "Base rate", "."], f: `f(No. of units) = No. of units × Base rate × ${(p / 100).toFixed(2)}`, where: base != null ? `Base rate = ${fmt(base)} / unit, Adjusted unit rate = ${fmt(r2((base * p) / 100))} / unit` : `Base rate = the contracted rate for the line` };
  }
  if (/paid a flat|flat \$[\d.]+ per visit|flat rate per visit/i.test(txt) && !/carved out|carve/i.test(txt)) {
    const r = (txt.match(/\$(\d+(?:\.\d+)?)/) || [])[1];
    return { lead: ["Pay the ", "Visit rate", " once for the visit, whatever codes or units are billed."], f: "f(Visit) = Visit rate", where: `Visit rate = ${r ? "$" + Number(r).toFixed(2) : "the flat rate"} per visit` };
  }
  if (/sequestration/i.test(txt)) {
    return { lead: ["Medicare pays its 80% ", "Medicare share", " of the allowed amount, then cuts it by the ", "Sequestration rate", ". Patient coinsurance is not reduced."], f: "f(Allowed) = Allowed × (1 − 0.80 × Sequestration rate)", where: "Sequestration rate = 2% (0.02), Effective cut = 1.6% of allowed" };
  }
  if (/contracted base rate|up to billed charges/i.test(txt)) {
    const r = (txt.match(/\$(\d+(?:\.\d+)?)/) || [])[1];
    return { lead: ["Pay the ", "Contracted rate", " for each unit, up to the ", "Billed", " charges."], f: "f(Billed, No. of units) = min(Billed, Contracted rate × No. of units)", where: `Contracted rate = ${r ? "$" + Number(r).toFixed(2) : "the contracted rate"} / unit` };
  }
  if (!/carved out|carve/i.test(txt) && /lower|whichever|\bcap\b/i.test(txt) && /\$\d/.test(txt)) {
    const cap = (txt.match(/\$(\d+(?:\.\d+)?)/) || [])[1];
    return { lead: ["Cap the ", "Sum of visit lines", " at the ", "Visit cap", " per date of service."], f: "f(Sum of visit lines) = min(Sum of visit lines, Visit cap)", where: `Sum of visit lines = Σ (Line rate × No. of units), Visit cap = $${cap}` };
  }
  if (/carved out|carve/i.test(txt)) {
    return { lead: ["Price ", "Carved-out lines", " at their own rate, on top of the ", "Visit rate", "."], f: "f(Visit) = Visit rate + Σ (Carve-out rate × No. of units)", where: "Carve-out rates as written in this provision" };
  }
  if (/practice-expense|MPPR/i.test(txt)) {
    return { lead: ["Pay the unit with the highest ", "PE RVU", " in full and cut the ", "Practice-expense portion", " of every other eligible unit by 50%."], f: "f(Unit) = Fee − 50% × (PE share × Fee)", where: "PE share = PE RVU ÷ Total RVU, from the 2025 CMS values" };
  }
  if (/\b4 (highest|units)|at most \d+ units/i.test(txt)) {
    return { lead: ["Split the visit into single units, rank them by price and keep the top ", "Unit limit", "."], f: "f(Visit) = Σ top N units by price", where: "N = 4 eligible units per visit" };
  }
  const days = (txt.match(/(\d+) days/) || [])[1];
  if (t.category === "Appeals" && days) return { lead: ["Set the ", "Appeal deadline", " from the ", "Remittance date", "."], f: "Appeal deadline = Remittance date + Filing window", where: `Filing window = ${days} days` };
  return null;
}
const fml = (f) => { const [l, r] = String(f).split(" = ", 2); const body = (x) => { const [b2, e] = x.split(" ^ "); return e ? <>{b2}<sup>{e}</sup></> : x; }; return r ? <><span className="pv2-fl">{l}</span><span className="pv2-eq">=</span><span>{body(r)}</span></> : body(String(f)); };
const MathLead = ({ parts, ctx }) => <div className="pv-lead">{parts.map((p, i) => (i % 2 ? <TermPop key={i} label={p} ctx={ctx || {}} /> : <span key={i}>{p}</span>))}</div>;

/* Resizable columns: drag the edge of a header to resize, double-click it to reset to automatic widths.
   On the first drag the current widths are captured and the table switches to fixed layout. */
function useColWidths(resetKey) {
  const ref = useRef(null);
  const [w, setW] = useState(null);
  useEffect(() => { setW(null); }, [resetKey]);
  const start = (i, ev) => {
    ev.preventDefault(); ev.stopPropagation();
    const base = w || [...ref.current.querySelectorAll("thead th")].map((t) => t.getBoundingClientRect().width);
    const x0 = ev.clientX, w0 = base[i];
    document.body.classList.add("colrs-drag");
    const mv = (e) => setW(() => { const a = [...base]; a[i] = Math.max(44, Math.round(w0 + e.clientX - x0)); return a; });
    const up = () => { document.removeEventListener("mousemove", mv); document.removeEventListener("mouseup", up); document.body.classList.remove("colrs-drag"); };
    document.addEventListener("mousemove", mv); document.addEventListener("mouseup", up);
    setW(base);
  };
  const tableProps = { ref, style: w ? { tableLayout: "fixed", width: w.reduce((a, b) => a + b, 0) } : undefined };
  const cols = w ? <colgroup>{w.map((x, i) => <col key={i} style={{ width: x }} />)}</colgroup> : null;
  const handle = (i, label) => <span className="colrs" role="separator" aria-orientation="vertical" aria-label={"Resize " + label + " column"} title="Drag to resize, double-click to reset" onMouseDown={(e) => start(i, e)} onDoubleClick={(e) => { e.stopPropagation(); setW(null); }} />;
  return { tableProps, cols, handle, sized: !!w };
}

/* ---------- provision popovers and Athelas AI editing ---------- */
function termInfo(name, ctx) {
  const n = String(name).toLowerCase();
  const c = ctx.contract || {}, r = ctx.row, b = ctx.base;
  const cpt = r ? (r.cpt === "All PT codes" ? "the visit" : "CPT " + r.cpt) : "each line";
  if (/^billed$/.test(n)) return { sym: "B", desc: "Charges billed on the claim line. The payer never pays more than this.", value: null };
  if (/contracted rate|base rate/.test(n)) return { sym: "R", desc: `Contracted unit rate for ${cpt} before this adjustment.`, value: b != null ? `R = ${fmt(b)}` : null };
  if (/escalator/.test(n)) return { sym: "e", desc: "Yearly increase written in the contract, applied on each anniversary.", value: c.escalatorPct ? `e = ${c.escalatorPct}% (${(c.escalatorPct / 100).toFixed(3)})` : null };
  if (/modifier|cq/.test(n)) return { sym: "CQ", desc: "Claim-line modifier for services delivered in whole or in part by a PTA or OTA.", value: null };
  if (/sum of visit/.test(n)) return { sym: "Σ", desc: "Total of every line on the visit, each at its line rate times its units.", value: null };
  if (/visit cap/.test(n)) return { sym: "C", desc: "Most the payer pays for one visit under this provision.", value: null };
  if (/visit rate/.test(n)) return { sym: "V", desc: "Flat amount paid once per visit, whatever codes or units are billed.", value: null };
  if (/carved/.test(n)) return { sym: "K", desc: "Codes priced at their own rate instead of the visit rate.", value: null };
  if (/pe rvu/.test(n)) return { sym: "PE", desc: "Practice-expense relative value unit from the 2025 CMS table. It decides which unit is paid in full.", value: null };
  if (/practice-expense/.test(n)) return { sym: "P", desc: "Share of a unit's fee that covers practice expense, PE RVU divided by total RVU.", value: null };
  if (/unit limit/.test(n)) return { sym: "N", desc: "Most eligible units paid per visit.", value: "N = 4" };
  if (/appeal deadline/.test(n)) return { sym: "D", desc: "Last day to dispute an underpayment with this payer.", value: null };
  if (/remittance/.test(n)) return { sym: "T", desc: "Date on the 835 remittance that reported the payment.", value: null };
  if (/%$/.test(n)) return { sym: "p", desc: "Share of the contracted rate that is paid.", value: `p = ${n}` };
  return { sym: "", desc: "", value: null };
}
function TermPop({ label, ctx }) {
  const info = termInfo(label, ctx);
  if (!info.desc) return <span>{label}</span>;
  return (
    <span className="tp-wrap" tabIndex={0}>
      <span className="pv-term">{label}</span>
      <span className="tpop up" role="tooltip">
        <span className="tpop-h"><span className="b">{label}</span>{info.sym && <span className="tpop-sym">{info.sym}</span>}</span>
        <span className="tpop-d">{info.desc}</span>
        {info.value && <span className="tpop-v">{info.value}</span>}
      </span>
    </span>
  );
}
const withTerms = (text, ctx) => String(text).split(/(contracted rate|base rate|modifier CQ)/i).map((p, i) => (i % 2 ? <TermPop key={i} label={p} ctx={ctx} /> : <span key={i}>{p}</span>));
function provNote(t, c) {
  if (t.ruleKey === "escalator" || /\b(rise|increase)s?\b/i.test(t.summary)) return `Applies automatically to dates of service on or after the escalator date${c.escalatorStart ? ", " + fmtDate(c.escalatorStart) : ""}.`;
  if (t.ruleKey === "pta" || /\bCQ\b|\bPTA\b/.test(t.summary + t.when)) return "Applies automatically to claim lines that carry the modifier.";
  if (t.category === "Appeals") return "Sets the appeal deadline on underpaid claims from this payer.";
  if (t.category === "State" || t.category === "Authorization") return "Holds claims or asks for authorization. It does not change the expected amount.";
  return "Applies automatically to every claim priced on this contract.";
}
function ProvPop({ t, contract, file }) {
  return (
    <span className="tp-wrap" tabIndex={0} aria-label={"About this provision: " + t.summary}>
      <Info size={16} className="pv-info" />
      <span className="tpop down wide" role="tooltip">
        <span className="tpop-h"><span className="b15">{ruleTitle(contract, t)}</span></span>
        <span className="tpop-d">{t.summary}</span>
        <span className="tpop-k">How it's calculated</span>
        <span className="tpop-calc">{sentence(t.then || t.summary)}</span>
        <span className="tpop-k sep">Source</span>
        <span className="tpop-d">{file}{t.section ? " · Section " + t.section : t.page ? " · Page " + t.page : ""}</span>
        <span className="tpop-d muted">{provNote(t, contract)}</span>
      </span>
    </span>
  );
}
function quickStarts(t) {
  const x = `${t.summary} ${t.then}`;
  if (t.ruleKey === "escalator" || /\b(rise|increase)s?\b/i.test(x)) return ["Change the increase to 3%", "Start the increase on Jan 1, 2027", "Apply it to Choice PPO only"];
  if (t.ruleKey === "pta" || /\bCQ\b|\bPTA\b/.test(x)) return ["Pay PTA services at 90%", "Also apply to modifier CO", "Exclude evaluations (97161)"];
  if (/cap|lower/i.test(x)) return ["Raise the visit cap by $10", "Apply the cap to Medicare plans only", "Exclude evaluations from the cap"];
  if (t.category === "Appeals") return ["Change the window to 120 days", "Count from the date of service instead", "Add a second-level appeal window"];
  return ["Rewrite this in simpler words", "Limit it to Commercial plans", "Add an effective date"];
}
function ProvisionAI({ term, contract, onApply, onClose }) {
  const [msgs, setMsgs] = useState([]);
  const [q, setQ] = useState("");
  const [busy, setBusy] = useState(false);
  const end = useRef(null);
  useEffect(() => { setMsgs([]); setQ(""); }, [term && term.id]);
  useEffect(() => { if (end.current && end.current.scrollIntoView) end.current.scrollIntoView({ block: "end" }); }, [msgs, busy]);
  if (!term) return null;
  const h = new Date().getHours();
  const hello = h < 12 ? "Good Morning" : h < 18 ? "Good Afternoon" : "Good Evening";
  const title = ruleTitle(contract, term);
  async function ask(text) {
    const ask0 = (text || "").trim(); if (!ask0 || busy) return;
    setMsgs((m) => [...m, { r: "u", t: ask0 }]); setQ(""); setBusy(true);
    try {
      const out = parseJSON(await callAI("You edit one provision of a healthcare payer contract. Reply with minified JSON only, no markdown: {\"when\":string,\"then\":string,\"summary\":string,\"reply\":string}. Keep when and then in plain English under 20 words each, summary under 25 words, reply one short sentence that says what changed.",
        `Payer: ${contract.masterPayer}. Provision: ${JSON.stringify({ section: term.section, category: term.category, summary: term.summary, when: term.when, then: term.then })}. Requested change: ${ask0}`));
      if (!out || !out.when || !out.then) throw new Error("bad");
      onApply({ when: out.when, then: out.then, summary: out.summary || term.summary });
      setMsgs((m) => [...m, { r: "a", t: out.reply || "Updated the provision." }]);
    } catch (e) {
      setMsgs((m) => [...m, { r: "a", t: "Athelas AI could not be reached, so nothing changed. Try again in a moment.", err: true }]);
    }
    setBusy(false);
  }
  return (
    <aside className="pvai" aria-label="Edit provision with Athelas AI">
      <div className="pvai-h"><span className="b">Athelas AI</span><span className="grow" /><button className="icon" aria-label="Close Athelas AI" onClick={onClose}><X size={18} /></button></div>
      <div className="pvai-s">
        {msgs.length === 0 ? (
          <div className="aihello">
            <svg width="72" height="72" viewBox="0 0 96 96" aria-hidden="true"><g fill="#1132ee" fillOpacity=".5"><ellipse cx="48" cy="26" rx="14" ry="22" /><ellipse cx="48" cy="70" rx="14" ry="22" /><ellipse cx="26" cy="48" rx="22" ry="14" /><ellipse cx="70" cy="48" rx="22" ry="14" /></g></svg>
            <div className="aigreet">{hello}</div>
            <div>How can I help you today?</div>
            <span className="pvai-chip"><Sparkles size={14} /><span className="ellip">Editing "{title}"</span></span>
          </div>
        ) : (
          <div className="aichat">
            <span className="pvai-chip"><Sparkles size={14} /><span className="ellip">Editing "{title}"</span></span>
            {msgs.map((m, i) => <div key={i} className={"aimsg " + m.r + (m.err ? " err" : "")}>{m.r === "a" && <Sparkles size={14} />}<span>{m.t}</span></div>)}
            {busy && <div className="aimsg a"><Loader2 size={14} className="spin" /><span className="muted">Editing the provision</span></div>}
            <div ref={end} />
          </div>
        )}
      </div>
      <div className="pvai-qs"><div className="muted small">Quick Start</div>{quickStarts(term).map((x) => <button key={x} disabled={busy} onClick={() => ask(x)}>{x}</button>)}</div>
      <div className="pvai-in">
        <input placeholder="Describe how to edit this provision" value={q} aria-label="Describe how to edit this provision" onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === "Enter" && ask(q)} />
        <button className="send" aria-label="Send" disabled={!q.trim() || busy} onClick={() => ask(q)}><ArrowUp size={16} /></button>
      </div>
    </aside>
  );
}

/* Effective dates for one provision (spec item 4: "Set new effective dates for each provision"). Blank means the contract's dates. */
function effErr(start, end, c) {
  if (start && end && start > end) return "Start must be on or before the end date";
  if (c && ((start && c.effectiveStart && start < c.effectiveStart) || (end && c.effectiveEnd && end > c.effectiveEnd))) return "Outside the contract dates";
  return "";
}
function EffDates({ t, contract, onChange, noLabel }) {
  const s0 = t.start || "", e0 = t.end || "", err = effErr(s0, e0, contract);
  const own = !!(t.start || t.end);
  return (
    <div className={"eff" + (err ? " err" : "")}>
      {!noLabel && <span className="eff-k"><CalendarDays size={14} />Effective</span>}
      <input type="date" aria-label="Provision start date" value={s0 || contract.effectiveStart || ""} onChange={(e) => onChange({ start: e.target.value === contract.effectiveStart ? "" : e.target.value })} />
      <span className="muted">to</span>
      <input type="date" aria-label="Provision end date" value={e0 || contract.effectiveEnd || ""} onChange={(e) => onChange({ end: e.target.value === contract.effectiveEnd ? "" : e.target.value })} />
      {err ? <span className="eff-e">{err}</span> : own ? <button type="button" className="link small" onClick={() => onChange({ start: "", end: "" })}>Use contract dates</button> : <span className="muted small">Contract dates</span>}
    </div>
  );
}
function RvCard({ title, extra, actions, open, onToggle, children }) {
  return (
    <section className={"pb-sec rvs" + (open ? " open" : "")}>
      <div className="rvs-h">
        <button type="button" className="pb-sh rvs-tg" aria-expanded={open} onClick={onToggle}><ChevronRight size={16} className={open ? "rot" : ""} aria-hidden="true" />{title}</button>
        {extra}<span className="grow" />{actions}
      </div>
      {open && <div className="pb-in rvs-b">{children}</div>}
    </section>
  );
}
const RV_PAGE = 10;

/* Amendments: a sample amendment proposes a few changes against the base contract. Each change can be kept or
   discarded in the review; kept changes become the next version. Real uploads are not compared in the demo. */
const addYear = (d) => (d ? String(Number(d.slice(0, 4)) + 1) + d.slice(4) : d);
function amendFor(base, name, sample) {
  const priced = base.rows.filter((r) => (r.method === "per_visit" ? r.flat : r.base) != null);
  const diffs = [];
  const lines = [`AMENDMENT TO PROVIDER PARTICIPATION AGREEMENT ${base.number}`, "", `${base.masterPayer} ("Payer") and Ridgeline Physical Therapy Group ("Provider") agree to amend the Agreement as follows, effective January 1, 2027.`, ""];
  if (!sample) return { diffs, text: null };
  if (base.effectiveEnd) {
    const to = addYear(base.effectiveEnd);
    const src = `The term of the Agreement is extended through ${fmtDate(to)}.`;
    lines.push("1. TERM. " + src, "");
    diffs.push({ id: "term", label: "Effective end", from: ctDate(base.effectiveEnd), to: ctDate(to), source: src, edit: (d) => ({ ...d, end: to }) });
  }
  const rs = priced.slice(0, 2);
  if (rs.length) {
    const parts = rs.map((r) => { const v = r.method === "per_visit" ? r.flat : r.base; return { r, v, nv: r2(v * 1.03) }; });
    const src = "The rates in the fee schedule exhibit are increased by 3% for the following services:";
    lines.push("2. RATES. " + src, ...parts.map((p) => `   ${p.r.cpt === "All PT codes" ? "All PT services" : "CPT " + p.r.cpt} (${p.r.plan}): ${fmt(p.v)} becomes ${fmt(p.nv)}`), "");
    parts.forEach((p, i) => diffs.push({ id: "rate" + i, label: `Rate, ${p.r.cpt === "All PT codes" ? "All PT" : p.r.cpt} ${p.r.plan}`, from: fmt(p.v), to: fmt(p.nv), rowId: p.r.id, source: `${fmt(p.v)} becomes ${fmt(p.nv)}`, edit: (d) => ({ ...d, rates: { ...(d.rates || {}), [p.r.id]: { ...((d.rates || {})[p.r.id] || {}), rate: String(p.nv) } } }) }));
  }
  const nt = { id: base.id + "-am-" + (base.version || 1), section: "A.3", category: "Rate", summary: "Functional capacity evaluations (97750) are carved out at $350 per service.", when: "A claim line has 97750", then: "Pay $350 per service, on top of the visit rate", source: "carved out at $350 per service" };
  lines.push("3. NEW PROVISION. Functional capacity evaluations (CPT 97750) are carved out at $350 per service.", "", "All other terms of the Agreement remain unchanged.");
  diffs.push({ id: "prov", label: "New provision", from: "None", to: "97750 carve-out at $350 per service", termId: nt.id, source: "carved out at $350 per service", edit: (d) => ({ ...d, addTerms: [...(d.addTerms || []), nt] }) });
  return { diffs, text: lines.join("\n") };
}
function missCount(c) {
  let n = (c.effectiveStart ? 0 : 1) + (c.effectiveEnd ? 0 : 1);
  c.rows.forEach((r) => { if ((r.method === "per_visit" ? r.flat : r.base != null ? r.base : r.flat) == null && !(r.method === "percent_of_fee_schedule" && r.discount != null)) n++; if (!r.state) n++; if (!r.cpt) n++; });
  return n;
}
const withKept = (e, am) => (am ? am.diffs.filter((d) => am.keep[d.id] !== false).reduce((acc, d) => d.edit(acc), { ...(e || {}) }) : e || {});

function ContractReview({ aiTermId, onAiEdit, cur, contract, viewer, focus, point, rowAnchor, patch, ruleList, onPreview }) {
  const am = cur.amend || null;
  const e = withKept(cur.edits, am);
  const [secOpen, setSecOpen] = useState({ details: true, rates: true, prov: true });
  const tg = (k) => setSecOpen((o) => ({ ...o, [k]: !o[k] }));
  const [pg, setPg] = useState(0);
  const [math, setMath] = useState({});
  const [editT, setEditT] = useState(null);
  const refs = useRef({});
  const set = (fn) => patch(cur.id, (x) => ({ edits: fn(x.edits || {}) }));
  const setKeep = (id, v) => patch(cur.id, (x) => ({ amend: { ...x.amend, keep: { ...x.amend.keep, [id]: v } } }));
  const changedRows = am ? Object.fromEntries(am.diffs.filter((d) => d.rowId && am.keep[d.id] !== false).map((d) => [d.rowId, true])) : {};
  const setRate = (id, k, v) => set((d) => ({ ...d, rates: { ...(d.rates || {}), [id]: { ...((d.rates || {})[id] || {}), [k]: v } } }));
  const view = applyEdits(contract, e);
  const allRows = view.rows;
  const pages = Math.max(1, Math.ceil(allRows.length / RV_PAGE));
  const pgc = Math.min(pg, pages - 1);
  const rows = allRows;
  const [rvClosed, setRvClosed] = useState({});
  const rw = useColWidths("rates");
  const groupsOf = (list) => { const out = []; list.forEach((r) => { const k = r.plan || "Other"; let g = out.find((x) => x.key === k); if (!g) { g = { key: k, rows: [] }; out.push(g); } g.rows.push(r); }); return out; };
  const locOpts = [...new Set([...contract.rows.map((r) => r.state).filter(Boolean), "All", "CT", "MA", "RI", "CT, MA", "CT, RI", "CT, MA, RI"])];
  const removedRates = Object.keys(e.removedRows || {}).length;
  const rateOf = (r) => (r.method === "per_visit" ? r.flat : r.base != null ? r.base : r.flat);
  const missEnd = !view.effectiveEnd, missStart = !view.effectiveStart;
  const refSched = (r) => rateOf(r) == null && r.method === "percent_of_fee_schedule" && r.discount != null;
  const rowMiss = (r) => ({ rate: rateOf(r) == null && !refSched(r), loc: !r.state, cpt: !r.cpt });
  const nMiss = (missStart ? 1 : 0) + (missEnd ? 1 : 0) + allRows.reduce((s, r) => { const m = rowMiss(r); return s + (m.rate ? 1 : 0) + (m.loc ? 1 : 0) + (m.cpt ? 1 : 0); }, 0);
  const firstMiss = () => { const k = missStart ? "start" : missEnd ? "end" : (allRows.find((r) => { const m = rowMiss(r); return m.rate || m.loc || m.cpt; }) || {}).id; if (k && k !== "start" && k !== "end") { const ix = allRows.findIndex((r) => r.id === k); setSecOpen((o) => ({ ...o, rates: true })); setTimeout(() => { const el = refs.current[k]; if (el) { el.scrollIntoView({ block: "center", behavior: "smooth" }); const b = el.querySelector("button"); if (b) b.click(); } }, 50); return; }
    setSecOpen((o) => ({ ...o, details: true })); setTimeout(() => { const el = k && refs.current[k]; if (el) { el.scrollIntoView({ block: "center", behavior: "smooth" }); el.focus(); } }, 50); };
  const baseRow = allRows.find((r) => r.method !== "per_visit" && r.base != null);
  const baseRate = baseRow ? calcUnit(baseRow, view, view.effectiveStart || TODAY, {}, false).amount : null;
  const terms = view.terms;
  const removed = contract.terms.filter((t) => (e.removedTerms || {})[t.id]);
  const openRules = ruleList.filter((r) => !(e.removedTerms || {})[r.id] && !cur.rules[r.id]).length;
  const addRate = () => {
    const p = (view.plans || [])[0] || {};
    const id = view.id + "-manual-" + Date.now();
    setSecOpen((o) => ({ ...o, rates: true })); set((d) => ({ ...d, added: [...(d.added || []), { id, contractId: view.id, cpt: "", svc: "", payer: p.payer || view.masterPayer, payerGroup: p.payerGroup || "", planType: p.planType || "", plan: p.plan || "", method: p.method === "per_visit" ? "per_unit" : p.method || "per_unit", base: null, discount: p.discountPct != null ? Number(p.discountPct) : null, flat: null, facility: p.facilities || "All facilities", state: "", units: "Per unit", apptType: "All", start: view.effectiveStart, end: view.effectiveEnd, escalates: false, source: "", manual: true }] }));
  };

  return (
    <>
      <section className="bd-card pb-card rv-one" aria-label={"Contract " + (view.number || contract.number)}>
        <div className="pb-ch rv-ch"><span className="rv-cn">{view.number || contract.number}</span>{am && <Chip tone="navy">{`v${contract.version || 1} to v${(contract.version || 1) + 1}`}</Chip>}<span className="grow" /><span className="muted small ellip rv-file" title={cur.name}>{cur.name}</span></div>
        <div className="rv-alerts">
        {am && (
          <div className="amban" role="region" aria-label="Amendment changes">
            <div className="amban-h"><ArrowLeftRight size={18} /><span><span className="incban-t">{am.diffs.length ? `Amendment changes: ${am.diffs.length} detected against ${contract.number} v${contract.version || 1}` : "No changes detected"}</span>
              <span className="incban-d">{am.diffs.length ? `Keep or discard each change. Kept changes are saved as v${(contract.version || 1) + 1}${am.reason ? ` with the reason "${am.reason}"` : ""}; the base contract is not duplicated.` : `Athelas AI could not compare this file in the demo. Any edits you make below are saved as v${(contract.version || 1) + 1}.`}</span></span></div>
            {am.diffs.map((d) => {
              const keep = am.keep[d.id] !== false;
              return (
                <div key={d.id} className={"amrow" + (keep ? "" : " off")}>
                  <button className="amrow-l" onClick={() => point(d.source, 0, { rowId: d.rowId, termId: d.termId })} title="Show it in the amendment">
                    <span className="b">{d.label}</span><span className="amrow-v"><s>{d.from}</s><ArrowRight size={14} /><span>{d.to}</span></span>
                  </button>
                  <div className="seg sm" role="group" aria-label={"Keep or discard " + d.label}>
                    <button className={keep ? "on" : ""} aria-pressed={keep} onClick={() => setKeep(d.id, true)}>Keep</button>
                    <button className={!keep ? "on" : ""} aria-pressed={!keep} onClick={() => setKeep(d.id, false)}>Discard</button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
        {nMiss > 0 && (
          <button className="incban" onClick={firstMiss}>
            <AlertTriangle size={18} />
            <span><span className="incban-t">{nMiss} incomplete field{nMiss === 1 ? "" : "s"} need{nMiss === 1 ? "s" : ""} manual entry</span>
              <span className="incban-d">Amber fields could not be read from the PDF. Click here to go to the first one.</span></span>
          </button>
        )}
        </div>
      <RvCard title="Contract details" open={secOpen.details} onToggle={() => tg("details")}>
        <label className="rv-f"><span>Payer / Agreement</span><input className="rv-in" value={e.payer != null ? e.payer : contract.masterPayer} onChange={(ev) => set((d) => ({ ...d, payer: ev.target.value }))} /></label>
        <div className="rv-2">
          <label className={"rv-f" + (missStart ? " miss" : "")}><span>Effective start</span><input ref={(el) => (refs.current.start = el)} className="rv-in" type="date" value={view.effectiveStart || ""} onChange={(ev) => set((d) => ({ ...d, start: ev.target.value }))} /></label>
          <label className={"rv-f" + (missEnd ? " miss" : "")}><span>Effective end</span><input ref={(el) => (refs.current.end = el)} className="rv-in" type="date" value={view.effectiveEnd || ""} onChange={(ev) => set((d) => ({ ...d, end: ev.target.value }))} /></label>
        </div>
        <div className="rv-facs"><span className="muted">Facilities:</span>{facsOf(view).map((f) => <Chip key={f}>{f}</Chip>)}</div>
      </RvCard>

      <RvCard title="Fee schedule rates" extra={<span className="cnt">{allRows.length}</span>} open={secOpen.rates} onToggle={() => tg("rates")} actions={<button className="btn" onClick={addRate}><Plus size={14} />Add rate</button>}>
        <div className="rvtbl">
          <table className="gtbl ctbl rvt">
            <thead><tr><th title="Click a procedure to see it in the contract">Procedure</th><th>Plan</th><th>Locality</th><th title="Discount %">Disc. %</th><th>Rate</th><th className="r" title="Expected allowed per unit, or per visit for flat rates">Allowed</th><th className="r" title="Expected revenue per year, from the last 12 months of claim volume">Rev. / yr</th><th className="rvt-x" aria-label="Actions" /></tr></thead>
            <tbody>
              {rows.map((r) => {
                const m = rowMiss(r);
                const amt = m.rate ? null : calcUnit(r, view, TODAY, onPreview, false).amount;
                const vol = r.manual ? null : volumeOf(r.plan, r.cpt);
                const isOn = focus && focus.rowId === r.id;
                const firstKey = m.cpt ? "cpt" : m.loc ? "loc" : m.rate ? "rate" : null;
                const reg = (k) => (el) => { if (firstKey === k) refs.current[r.id] = el; };
                const toSrc = () => { if (r.manual) return; const a2 = rowAnchor(r); point(a2.needle, a2.nth, { toEol: a2.toEol, rowId: r.id, page: a2.page }); };
                const num = (v) => (!/^\d+(\.\d+)?$/.test(v) ? "Enter a number" : "");
                const isPct = r.method === "percent_of_fee_schedule";
                return (
                  <tr key={r.id} className={"rvrow" + (m.cpt || m.loc || m.rate ? " missrow" : "") + (isOn ? " active" : "") + (changedRows[r.id] ? " chg" : "") + (r.manual ? "" : " rv-link")} title={r.manual ? undefined : "Show where this rate is in the contract"} onClick={(e) => { if (e.target.closest(".ecw, button, select, input, textarea, a")) return; toSrc(); }}>
                    <td className="ec" ref={reg("cpt")}><div className="rvp"><span className="rvp-i">{m.cpt || m.loc || m.rate ? <AlertTriangle size={16} aria-label="This row has missing information" /> : null}</span>{r.manual
                      ? <SheetCell type="code" miss={m.cpt} value={r.cpt} onSave={(v) => setRate(r.id, "cpt", v)} display={<span className="mono">{r.cpt || "Add"}</span>} />
                      : <button className="ecell plain" title={(r.svc ? r.svc + ". " : "") + "Show where this rate is in the contract"} onClick={toSrc}><span className="mono b">{r.cpt === "All PT codes" ? "All PT" : r.cpt}</span></button>}</div></td>
                    <td><span className="nowrap" title={r.payerGroup + (r.method === "per_visit" ? ", flat rate per visit" : "")}>{r.plan || "n/a"}</span></td>
                    <td className="ec" ref={reg("loc")}>
                      <SelCell miss={m.loc} value={r.state || ""} options={locOpts} onSave={(v) => setRate(r.id, "locality", v)} />
                    </td>
                    <td className={isPct ? "ec" : ""}>{isPct ? <SheetCell type="percent" value={r.discount != null ? String(r.discount) : ""} onSave={(v) => setRate(r.id, "discount", v)} display={r.discount != null ? r.discount + "%" : "n/a"} /> : <span className="muted" title="Flat rate per visit">n/a</span>}</td>
                    <td className="ec" ref={reg("rate")}><SheetCell type="money" miss={m.rate} value={rateOf(r) != null ? rateOf(r).toFixed(2) : ""} onSave={(v) => setRate(r.id, "rate", v)} display={<span title={refSched(r) ? (r.basis || "Referenced fee schedule") : undefined}>{rateOf(r) != null ? fmt(rateOf(r)) : refSched(r) ? <span className="muted">Fee schedule</span> : "Add"}</span>} /></td>
                    <td className="r mono nowrap rv-num" title={r.method === "per_visit" ? "per visit" : "per unit"}>{amt != null ? fmt(amt) : "–"}</td>
                    <td className="r mono nowrap rv-num">{amt != null && vol ? fmt(r2(amt * vol), 0) : <span className="muted" title={r.manual ? "" : "No claim history for this plan in the demo"}>–</span>}</td>
                    <td className="rvt-x"><button className="icon rv-del" aria-label={"Delete rate " + (r.cpt || "new rate") + " " + (r.plan || "")} title="Delete rate" onClick={() => set((d) => ({ ...d, removedRows: { ...(d.removedRows || {}), [r.id]: true } }))}><Trash2 size={16} /></button></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {removedRates > 0 && <div className="pv-removed muted small">{removedRates} rate{removedRates === 1 ? "" : "s"} deleted. <button className="link" onClick={() => set((d) => ({ ...d, removedRows: {} }))}>Restore</button></div>}
      </RvCard>

      <RvCard title="Provisions" extra={<span className="cnt">{terms.length}</span>} open={secOpen.prov} onToggle={() => tg("prov")}>
        {(
          <>
            {terms.map((t, i) => {
              const mx = mathOf(view, t, baseRate);
              const ctx = { contract: view, row: baseRow, base: baseRate };
              return (
                <div key={t.id} className={"pv-card pv2" + ((focus && focus.termId === t.id) || aiTermId === t.id ? " focus" : "")}>
                  <div className="pv2-top">
                    <div className="pv2-ttl">
                      <div className="pv2-eye">{t.category === "Rate" ? "Pricing" : t.category}{isPricingTerm(t) && (() => { const pos = pricingOrder(view).findIndex((x) => x.id === t.id); return pos >= 0 ? <><span className="pv2-dot" />Priority {t.priority ?? pos}</> : null; })()}</div>
                      <div className="pv2-name">{(t.source || t.page) ? <button type="button" className="pv2-src" title="Show it in the contract" onClick={() => point(t.source || t.src, 0, { termId: t.id, page: t.page })}>{t.title || (t.ruleKey || t.category === "State" || t.category === "Authorization" ? ruleTitle(view, t) : provName(t, view))}</button> : (t.title || (t.ruleKey || t.category === "State" || t.category === "Authorization" ? ruleTitle(view, t) : provName(t, view)))} <ProvPop t={t} contract={view} file={cur.name} /></div>
                    </div>
                    <div className="pv2-act">
                      
                      <button className={"icon pv-ai" + (aiTermId === t.id ? " on" : "")} aria-label={"Edit provision " + (i + 1)} title="Edit" onClick={() => onAiEdit && onAiEdit(t.id)}><Pencil size={16} /></button>
                      <button className="icon" aria-label={"Delete provision " + (i + 1)} title="Delete" onClick={() => { set((d) => ({ ...d, removedTerms: { ...(d.removedTerms || {}), [t.id]: true } })); if (aiTermId === t.id && onAiEdit) onAiEdit(null); }}><Trash2 size={16} /></button>
                    </div>
                  </div>
                  <div className="pv2-rule">
                    <span className="pv2-k if"><ListFilter size={14} />If</span><span className="pv2-v">{t.when && t.when !== t.then && t.when !== t.summary ? withTerms(sentence(t.when), ctx) : `Every claim on ${view.masterPayer || contract.masterPayer}`}</span>
                    <span className="pv2-k then"><ArrowRight size={14} />Then</span><span className="pv2-v">{withTerms(sentence(t.then || t.summary), ctx)}</span>
                    <span className="pv2-k eff"><CalendarDays size={14} />Effective</span><span className="pv2-v">{ctDate(t.start || view.effectiveStart) || "Contract start"} to {ctDate(t.end || view.effectiveEnd) || "contract end"}{(t.start || t.end) && <span className="muted small"> · Set on this provision</span>}</span>
                  </div>
                  {mx ? (
                    <div className="pv2-math">
                      <div className="pv2-mh">How it's calculated</div>
                      <MathLead parts={mx.lead} ctx={ctx} />
                      <div className="pv2-f">{fml(mx.f)}</div>
                      <div className="pv2-w">{String(mx.where).split(/,\s(?=[A-Z])/).map((w, k) => { const q = w.indexOf(" = "); return <span key={k} className="pv2-var">{q > 0 ? <><span className="muted">{w.slice(0, q)}</span><span className="b">{w.slice(q + 3)}</span></> : w}</span>; })}</div>
                    </div>
                  ) : null}
                </div>
              );
            })}
            {removed.length > 0 && <div className="pv-removed muted small">{removed.length} provision{removed.length === 1 ? "" : "s"} removed. <button className="link" onClick={() => set((d) => ({ ...d, removedTerms: {} }))}>Restore</button></div>}
            {!terms.length && !removed.length && <div className="muted pad">No provisions were found on the pages that were read.</div>}
          </>
        )}
      </RvCard>
      </section>
    </>
  );
}

function AddContractFlow({ mode = "pdf", start, onCancel, onPublish, setAiHook, onProgress, onSettled }) {
  /* resizable split between the review column and the document preview; the contracts list keeps its width */
  const bodyRef = useRef(null);
  const [midW, setMidW] = useState(null);
  const LIST_W = 240, MIN_MID = 420, MIN_DOC = 280;
  const clampMid = (w) => { const b = bodyRef.current; const max = b ? b.clientWidth - LIST_W - MIN_DOC - 8 : w; return Math.round(Math.max(MIN_MID, Math.min(max, w))); };
  const midNow = () => { const b = bodyRef.current; const el = b && b.querySelector(".cmid"); return el ? el.getBoundingClientRect().width : MIN_MID; };
  const startDrag = (ev) => {
    ev.preventDefault();
    const x0 = ev.clientX, w0 = midNow();
    const mv = (e) => setMidW(clampMid(w0 + e.clientX - x0));
    const up = () => { window.removeEventListener("pointermove", mv); window.removeEventListener("pointerup", up); document.body.style.cursor = ""; document.body.style.userSelect = ""; };
    document.body.style.cursor = "col-resize"; document.body.style.userSelect = "none";
    window.addEventListener("pointermove", mv); window.addEventListener("pointerup", up);
  };
  const keyDrag = (ev) => { if (ev.key === "ArrowLeft" || ev.key === "ArrowRight") { ev.preventDefault(); setMidW(clampMid(midNow() + (ev.key === "ArrowRight" ? 40 : -40))); } };
  const [items, setItems] = useState([]);
  const [sel, setSel] = useState(null);
  const [step, setStep] = useState(1);
  const [menu, setMenu] = useState(false);
  const [focus, setFocus] = useState(null);
  const [open, setOpen] = useState({ rates: false, terms: false });
  const [helpful, setHelpful] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const [excluded, setExcluded] = useState({});
  const fileRef = useRef(null), moreRef = useRef(null), menuRef = useRef(null);
  const started = useRef(new Set()), pdfs = useRef({}), gens = useRef({});

  const patch = (id, p) => setItems((prev) => prev.map((x) => (x.id === id ? { ...x, ...(typeof p === "function" ? p(x) : p) } : x)));
  useEffect(() => {
    if (!menu) return;
    const h = (e) => { if (menuRef.current && !menuRef.current.contains(e.target)) setMenu(false); };
    const k = (e) => { if (e.key === "Escape") setMenu(false); };
    document.addEventListener("mousedown", h); document.addEventListener("keydown", k);
    return () => { document.removeEventListener("mousedown", h); document.removeEventListener("keydown", k); };
  }, [menu]);
  useEffect(() => () => { Object.values(pdfs.current).forEach((d) => { try { d.destroy(); } catch (e) { /* ignore */ } }); }, []);
  useEffect(() => { setFocus(null); setShowAll(false); }, [sel]);

  /* ---------- reading one contract ---------- */
  async function readSpecialized(id, text, s, t0) {
    if (s.sample) { AI_HOLD++; try { return await readSpecialized0(id, text, s, t0); } finally { AI_HOLD--; } }
    return readSpecialized0(id, text, s, t0);
  }
  async function readSpecialized0(id, text, s, t0) {
    patch(id, { steps: STAGES, stage: 0 });
    const timer = setInterval(() => patch(id, (x) => ({ stage: Math.min(x.stage + 1, STAGES.length - 1) })), PACE);
    const doc = { type: "text", text: "CONTRACT DOCUMENT:\n" + text };
    const ask = async (p) => { try { return { ok: true, data: parseJSON(await callAI(SYS_PARSE, [doc, { type: "text", text: p }])) }; } catch (e) { return { ok: false }; } };
    const [a, b] = await Promise.all([ask(PROMPT_A), ask(PROMPT_B)]);
    const okA = a.ok && validA(a.data), okB = b.ok && validB(b.data);
    const rawA = okA ? normA(a.data) : CASCADIA_RAW;
    const terms = okB ? b.data.terms.slice(0, 6) : CASCADIA_TERMS;
    let contract = buildContract({ ...rawA, terms }, { file: s.name, uploaded: "Today", bytes: s.bytes || null });
    /* The sample contract demonstrates fields the parser could not read: the end date, one rate and one locality. */
    if (s.sample) contract = { ...contract, effectiveEnd: null, rows: contract.rows.map((r) => (r.plan === "Select HMO" ? { ...r, flat: null, end: null } : r.plan === "Choice PPO" && r.cpt === "97140" ? { ...r, state: "", end: null } : { ...r, end: null })) };
    await sleep(Math.max(0, PACE * STAGES.length - (Date.now() - t0)));
    clearInterval(timer);
    return { contract, kind: "cascadia", liveA: okA, liveB: okB };
  }
  async function readRatePages(g, pages, onTick) {
    let done = 0;
    await pool(pages.map((n) => async () => {
      let j = null;
      try { j = parseLoose(await callAI(SYS_GEN, [{ type: "text", text: "PAGE " + n + " OF THE CONTRACT:\n" + g.pageTexts[n - 1].slice(0, 9000) }, { type: "text", text: P_RATES }])); } catch (e) { j = null; }
      if (j && Array.isArray(j.rows)) {
        j.rows.forEach((a) => {
          const r = rowFrom(a, j.sched, n); if (!r) return;
          const key = [r.service, r.codes, r.method, r.amount, r.pct, r.year, r.product].join("|");
          if (!g.seen.has(key)) { g.seen.add(key); g.rows.push(r); }
        });
        if (!g.meta.readRate.includes(n)) g.meta.readRate.push(n);
      } else if (!g.meta.failedRate.includes(n)) g.meta.failedRate.push(n);
      done++; if (onTick) onTick(done, pages.length);
    }), 4);
    g.rows.sort((a, b) => a.page - b.page);
  }
  async function readGeneric(id, pageTexts, s) {
    if (s.sample) { AI_HOLD++; try { return await readGeneric0(id, pageTexts, s); } finally { AI_HOLD--; } }
    return readGeneric0(id, pageTexts, s);
  }
  async function readGeneric0(id, pageTexts, s) {
    patch(id, { steps: GEN_STEPS, stage: 2 }); await sleep(PACE);
    const sr = stateRange(pageTexts);
    const rank = rankPages(pageTexts, sr);
    const stateAddenda = sr ? sr.end - sr.start + 1 : 0;
    const rateSet = new Set(rank.rate);
    const termPages = rank.term.filter((x) => !rateSet.has(x.n)).sort((a, b) => b.score - a.score).slice(0, 6).map((x) => x.n).sort((a, b) => a - b);
    const g = { header: null, rows: [], terms: [], seen: new Set(), pageTexts, meta: { pageCount: pageTexts.length, rateCands: rank.rate, readRate: [], failedRate: [], stateAddenda, termPages } };
    gens.current[id] = g;
    patch(id, { stage: 3 }); await sleep(PACE);
    try { g.header = parseLoose(await callAI(SYS_GEN, [{ type: "text", text: "OPENING PAGES OF THE CONTRACT:\n" + pageTexts.slice(0, 3).join("\n\n").slice(0, 9000) }, { type: "text", text: P_HEADER }])); } catch (e) { g.header = null; }
    const first = rank.rate.slice(0, 8);
    patch(id, (x) => ({ stage: 4, steps: x.steps.map((v, k) => (k === 4 ? `Reading rate pages (0 of ${first.length})` : v)) })); await sleep(PACE);
    await readRatePages(g, first, (d, t) => patch(id, (x) => ({ steps: x.steps.map((v, k) => (k === 4 ? `Reading rate pages (${d} of ${t})` : v)) })));
    patch(id, { stage: 5 }); await sleep(PACE);
    const chunks = []; for (let i = 0; i < termPages.length; i += 2) chunks.push(termPages.slice(i, i + 2));
    await pool(chunks.map((ps) => async () => {
      try {
        const j = parseLoose(await callAI(SYS_GEN, [{ type: "text", text: ps.map((n) => "PAGE " + n + ":\n" + pageTexts[n - 1].slice(0, 7000)).join("\n\n") }, { type: "text", text: P_TERMS }]));
        (j && j.terms ? j.terms : []).forEach((a) => {
          if (!Array.isArray(a) || !a[2]) return;
          const nsrc = normStr(a[3]); const pg = ps.find((n) => normStr(pageTexts[n - 1]).includes(nsrc)) || ps[0];
          g.terms.push({ section: a[0] ? String(a[0]) : "", category: a[1] ? String(a[1]) : "Other", summary: String(a[2]), src: a[3] ? String(a[3]) : "", page: pg });
        });
      } catch (e) { /* terms are optional */ }
    }), 3);
    if (!g.rows.length && !g.header) {
      const fb = offlineFor(pageTexts);
      if (!fb) throw new Error("The AI could not read this contract" + (LAST_AI_ERROR ? " (" + LAST_AI_ERROR + ")" : "") + ". Check that the AI is allowed to run, then try again.");
      g.header = fb.header;
      const find = (needle) => pageTexts.findIndex((p) => normStr(p).includes(normStr(needle))) + 1;
      const rp = find(fb.marker) || Math.min(2, pageTexts.length);
      fb.rows.forEach((a) => { const r = rowFrom(a, fb.sched, rp); if (r) g.rows.push(r); });
      g.meta.readRate = [rp]; g.meta.failedRate = [];
      fb.terms.forEach((a) => g.terms.push({ section: a[0], category: a[1], summary: a[2], src: a[3], page: find(a[3]) || 1 }));
      return { contract: buildGeneric(g, s), kind: "generic", liveA: false, liveB: false };
    }
    return { contract: buildGeneric(g, s), kind: "generic", liveA: true, liveB: true };
  }
  async function runItem(it) {
    const id = it.id, t0 = Date.now();
    try {
      let pageTexts = null, fullText = it.text, vw = null;
      if (it.bytes) {
        patch(id, { steps: ["Opening the PDF", "Reading the text on every page"], stage: 0 }); await sleep(PACE);
        const lib = await loadPdfJs();
        if (lib) {
          const pdf = await lib.getDocument({ data: it.bytes.slice(0) }).promise;
          pdfs.current[id] = pdf; patch(id, { stage: 1 }); await sleep(PACE);
          const index = await indexPdf(pdf);
          vw = { kind: "pdf", pdf, index }; patch(id, { viewer: vw });
          if (!index.hasText) throw new Error("This PDF has no text layer. It looks scanned, and this demo reads text PDFs.");
          pageTexts = index.pages.map((p) => p.text); fullText = pageTexts.join("\n\n");
        } else if (it.sample && it.name === SAMPLES[0].name) { fullText = CONTRACT_TEXT; vw = { kind: "text", text: fullText }; patch(id, { viewer: vw }); }
        else throw new Error("The page viewer could not be loaded in this environment, so this PDF cannot be read page by page.");
      } else { vw = { kind: "text", text: fullText }; patch(id, { viewer: vw }); }
      if (!pageTexts) { pageTexts = []; for (let i = 0; i < fullText.length; i += 3500) pageTexts.push(fullText.slice(i, i + 3500)); }
      const isSample = /cascadia mutual health/i.test(fullText) && /exhibit b/i.test(fullText);
      const out = isSample ? await readSpecialized(id, fullText, it, t0) : await readGeneric(id, pageTexts, it);
      out.contract.pages = vw && vw.kind === "pdf" ? vw.index.pages.length : null;
      patch(id, { status: "done", result: { contract: out.contract, kind: out.kind, liveA: out.liveA, liveB: out.liveB, ms: Date.now() - t0 }, stage: 99 });
    } catch (e) {
      patch(id, { status: "error", error: String((e && e.message) || e) });
    }
  }
  useEffect(() => {
    const reading = items.filter((i) => i.status === "reading").length;
    items.filter((i) => i.status === "queued" && !started.current.has(i.id)).slice(0, Math.max(0, 2 - reading)).forEach((i) => { started.current.add(i.id); patch(i.id, { status: "reading" }); runItem(i); });
  }, [items]);

  function retryItem(it) { started.current.add(it.id); patch(it.id, { status: "reading", error: null, result: null, stage: 0 }); runItem(it); }

  async function readMore(id) {
    const g = gens.current[id]; const it = items.find((x) => x.id === id);
    if (!g || !it || it.more) return;
    patch(id, { more: true });
    const next = g.meta.rateCands.filter((n) => !g.meta.readRate.includes(n)).slice(0, 8);
    g.meta.failedRate = g.meta.failedRate.filter((n) => !next.includes(n));
    await readRatePages(g, next);
    patch(id, (x) => ({ more: false, result: { ...x.result, contract: buildGeneric(g, x) } }));
  }

  /* ---------- adding and removing files ---------- */
  const addFiles = (list) => {
    const files = [...list]; if (!files.length) return;
    Promise.all(files.map((f) => new Promise((res) => {
      const rd = new FileReader();
      if (/pdf$/i.test(f.name)) { rd.onload = () => res(mkItem({ name: f.name, size: f.size, bytes: new Uint8Array(rd.result) })); rd.readAsArrayBuffer(f); }
      else { rd.onload = () => res(mkItem({ name: f.name, size: f.size, text: String(rd.result) })); rd.readAsText(f); }
    }))).then((news) => { setItems((p) => [...p, ...news]); setSel((s) => s || news[0].id); });
  };
  const addSamples = (only) => { const news = (only ? SAMPLES.filter((x) => x.main) : SAMPLES).map((s) => mkItem({ name: s.name, size: s.size, bytes: b64ToBytes(s.b64), sample: true })); setItems((p) => [...p, ...news]); setSel((s) => s || news[0].id); };
  useEffect(() => {
    if (start && start.items) { setItems(start.items); setSel(start.items[0].id); }
    else if (start && start.amend) {
      const { base, name, reason, sample } = start.amend;
      const a = amendFor(base, name, sample);
      const it = { ...mkItem({ name }), status: "done", stage: 99, viewer: a.text ? { kind: "text", text: a.text } : null, result: { contract: base, kind: base.kind || "base", liveA: true, liveB: true, ms: 0 }, amend: { baseId: base.id, reason: reason || "", diffs: a.diffs, keep: {} } };
      setItems([it]); setSel(it.id);
    } else if (start && start.samples) addSamples(start.samples === "single"); else if (start && start.files) addFiles(start.files);
  }, []); // eslint-disable-line
  const removeItem = (id) => {
    setItems((p) => { const n = p.filter((x) => x.id !== id); if (sel === id) setSel(n[0] ? n[0].id : null); return n; });
    if (pdfs.current[id]) { try { pdfs.current[id].destroy(); } catch (e) { /* ignore */ } delete pdfs.current[id]; }
  };

  /* ---------- derived state for the selected contract ---------- */
  const cur = items.find((i) => i.id === sel) || null;
  const contract = cur && cur.result ? cur.result.contract : null;
  const isGen = !!contract && contract.kind === "generic";
  const viewer = cur ? cur.viewer : null;
  const text = viewer && viewer.kind === "text" ? viewer.text : null;
  const hasFn = (it) => (it.viewer && it.viewer.kind === "pdf" ? (s) => !!findInIndex(it.viewer.index, s) || !!findInIndex(it.viewer.index, firstWords(s, 4)) : it.viewer && it.viewer.kind === "text" ? (s) => computeMarks(it.viewer.text, [s]).length > 0 : null);
  const qaOf = (it) => (it.result && !it.amend ? (it.result.contract.kind === "generic" ? qaGeneric(it.result.contract) : qaFor(it.result.contract, hasFn(it))) : null);
  const qa = useMemo(() => (cur ? qaOf(cur) : null), [cur && cur.result, cur && cur.viewer]);
  const pendingOf = (it) => (it.status === "done" && it.result ? missCount(applyEdits(it.result.contract, withKept(it.edits, it.amend))) : null);
  const pending = cur && qa ? qa.reviews.filter((r) => !cur.accepted[r.id]).length : 0;
  const sources = contract ? (isGen ? [...contract.rows.map((r) => r.source), ...contract.terms.map((t) => t.source)] : [...contract.plans.map((p) => p.source), ...contract.terms.map((t) => t.source)]) : [];
  const hints = contract ? (isGen ? [...contract.rows.map((r) => r.page), ...contract.terms.map((t) => t.page)] : []) : [];
  const baseMarks = useMemo(() => (text && contract ? computeMarks(text, sources) : []), [text, contract]);
  const textMark = useMemo(() => (focus && text ? resolveAnchor(text, focus.needle, focus.nth, focus.toEol) : null), [focus, text]);
  const marks = textMark ? [...baseMarks.filter((m) => m.end <= textMark.start || m.start >= textMark.end), { ...textMark, idx: 1000 }].sort((x, y) => x.start - y.start) : baseMarks;
  const pdfHit = useMemo(() => (focus && viewer && viewer.kind === "pdf" ? findInIndex(viewer.index, focus.needle, focus.nth, focus.page, focus.toEol) || findInIndex(viewer.index, firstWords(focus.needle, 4), 0, focus.page, focus.toEol) : null), [focus, viewer]);
  const softHits = useMemo(() => (viewer && viewer.kind === "pdf" && contract ? sources.slice(0, 400).map((s, i) => (s ? findInIndex(viewer.index, s, 0, hints[i]) : null)).filter(Boolean) : []), [viewer, contract]);
  const rectsByPage = useMemo(() => rectsFromHits(softHits, pdfHit), [softHits, pdfHit]);
  const cmap = contract ? { [contract.id]: contract } : {};
  const ruleOnPreview = contract ? { [contract.id + ":escalator"]: true, [contract.id + ":pta"]: true } : {};
  const point = (needle, nth, meta = {}) => setFocus({ needle, nth: nth || 0, nonce: Date.now(), ...meta });
  const rowAnchorFor = (row, ctr, item) => {
    if (!ctr) return { needle: "", nth: 0 };
    /* amendments: a rate the amendment changes jumps to its line; every other rate is covered by the "remain unchanged" clause */
    if (item && item.amend) {
      const tx = (item.viewer && item.viewer.text) || "";
      if (/^\d{5}$/.test(row.cpt) && tx.includes("CPT " + row.cpt)) return { needle: "CPT " + row.cpt, nth: 0, toEol: true };
      const keep = (tx.match(/All other terms[^.\n]*\./) || [])[0];
      if (keep) return { needle: keep, nth: 0 };
    }
    if (ctr.kind === "generic") return { needle: row.source, nth: 0, page: row.page };
    const contract = ctr;
    const p = contract.plans.find((x) => x.plan === row.plan);
    /* codes listed in the fee schedule exhibit jump to their line; codes priced only by the external fee schedule jump to the plan's payment clause */
    if (p && p.method !== "per_visit" && p.feeSchedule && /^\d{5}$/.test(row.cpt) && row.base != null) {
      const order = [...new Set(contract.plans.map((x) => x.feeSchedule).filter(Boolean))].sort();
      return { needle: "CPT " + row.cpt, nth: Math.max(0, order.indexOf(p.feeSchedule)), toEol: true };
    }
    return { needle: (p && p.source) || contract.masterPayer, nth: 0 };
  };
  const rowAnchor = (row) => rowAnchorFor(row, contract);
  const escTerm = contract && contract.terms.find((t) => t.ruleKey === "escalator");

  useEffect(() => {
    if (!contract) {
      setAiHook({ context: "The user is adding one or more contracts in Air. They can upload several PDFs at once. Athelas AI reads each one: payer, provider, rates (case rates, per diems, flat rates per code, percent of a fee schedule, percent of billed charges), and terms such as timely filing, dispute windows, termination, escalators, license and state rules. For each contract the user reviews QA checks and accepts suggested actions next to the document, chooses which proposed rules to create as drafts on the Rules page, then publishes the contracts to the repository together.", prompts: [{ q: "What can I upload here?" }, { q: "What happens after I upload?" }] });
      return;
    }
    if (isGen) {
      const m = contract.meta;
      setAiHook({
        context: `Contract just read: ${contract.masterPayer}, provider ${contract.provider || "unknown"}, effective ${contract.effectiveStart || "unknown"}. ${contract.rows.length} rate rows read from ${m.readRate.length} of ${m.rateCands.length} rate pages out of ${m.pageCount} pages. State addenda pages not read: ${m.stateAddenda}. Rates: ${contract.rows.slice(0, 70).map((r) => `${r.plan} | ${r.svc} | ${r.cpt} | ${METHOD[r.method]} | ${r.flat != null ? "$" + r.flat : r.discount != null ? r.discount + "%" + (r.basis ? " of " + r.basis : "") : "n/a"} | year ${r.year || "n/a"} | page ${r.page}`).join("; ")}. Terms: ${contract.terms.map((t) => `${t.category}: ${t.summary} (page ${t.page})`).join(" | ")}. Suggested actions awaiting the user: ${qa ? qa.reviews.filter((r) => !cur.accepted[r.id]).map((r) => r.label).join("; ") || "none" : "none"}. Contracts in this batch: ${items.map((i) => i.name).join(", ")}.`,
        prompts: [{ q: "Which items need my review?" }, { q: "How does this contract pay?" }, { q: "What are the filing and dispute deadlines?" }],
      });
      return;
    }
    const ctx = `Contract just read: ${contract.masterPayer}, effective ${contract.effectiveStart} to ${contract.effectiveEnd}. Plans: ${contract.plans.map((p) => `${p.plan} (${METHOD[p.method]}${p.discountPct ? " " + p.discountPct + "%" : ""}${p.flatRate ? " $" + p.flatRate : ""})`).join("; ")}. Terms: ${contract.terms.map((t) => `Section ${t.section}: ${t.summary}`).join(" | ")}. Suggested actions awaiting the user: ${qa ? qa.reviews.filter((r) => !cur.accepted[r.id]).map((r) => r.label).join("; ") || "none" : "none"}.` + (text ? "\n\nDocument text:\n" + text : "");
    setAiHook({
      context: ctx,
      prompts: [
        { q: "Which items need my review?" },
        { q: "Show me the escalator clause", act: () => escTerm && point(escTerm.source, 0, { termId: escTerm.id }) },
        { q: "Where do the fee schedules come from?", act: () => point("Exhibit B. ", 0, { toEol: true }) },
      ],
    });
  }, [contract, text, pending, isGen, sel]);

  /* ---------- batch state ---------- */
  const settled = items.length > 0 && items.every((i) => i.status === "done" || i.status === "error");
  const doneItems = items.filter((i) => i.status === "done");
  useEffect(() => {
    if (onProgress) onProgress(items.map((i) => ({ id: i.id, name: i.name, status: i.status, steps: i.steps || [], stage: i.stage || 0 })));
    if (settled && onSettled) onSettled();
  }, [items]); // eslint-disable-line
  const included = doneItems.filter((i) => !excluded[i.id]);
  const blocking = included.filter((i) => pendingOf(i) > 0);
  const rulesOf = (it) => (it.result ? it.result.contract.terms.filter(isRuleable) : []);
  const rulesOpen = included.reduce((s, i) => s + rulesOf(i).filter((x) => !i.rules[x.id]).length, 0);
  const approveAllEverywhere = () => setItems((p) => p.map((i) => (included.includes(i) ? { ...i, rules: { ...i.rules, ...Object.fromEntries(rulesOf(i).map((x) => [x.id, true])) } } : i)));
  const ruleList = contract ? contract.terms.filter(isRuleable) : [];
  const approvedN = cur ? ruleList.filter((x) => cur.rules[x.id]).length : 0;
  const canContinue = settled && doneItems.length > 0;
  const ready = included.filter((i) => !(pendingOf(i) > 0));
  const canPublish = ready.length > 0;
  const idle = items.length === 0;
  const label = (it) => (it.result ? it.result.contract.number : it.name);
  const sub = (it) => (it.status === "error" ? "Could not be read" : it.status === "queued" ? "Waiting to start" : it.status === "reading" ? "Reading the contract" : pendingOf(it) > 0 ? `${pendingOf(it)} field${pendingOf(it) === 1 ? " needs" : "s need"} manual entry` : it.result.contract.masterPayer);
  const statusIcon = (it) => {
    if (it.status === "queued" || it.status === "reading") return <Loader2 size={16} className="spin" />;
    if (it.status === "error") return <AlertTriangle size={16} className="neg" />;
    return pendingOf(it) > 0 ? <AlertTriangle size={16} className="warnc" aria-label="Has incomplete fields" /> : <CheckCircle2 size={16} className="okc" />;
  };
  const ratesShown = showAll ? (contract ? contract.rows : []) : (contract ? contract.rows.slice(0, 80) : []);

  const [confirm, setConfirm] = useState(false);
  const [aiEdit, setAiEdit] = useState(null), [docTab, setDocTab] = useState("edit");
  const doPublish = () => { const keep = items.filter((i) => !ready.includes(i)); onPublish(ready.map((i) => ({ amend: i.amend ? { ...i.amend, name: i.name, kept: i.amend.diffs.filter((d) => i.amend.keep[d.id] !== false).length } : null, contract: applyEdits(i.result.contract, withKept(i.edits, i.amend)), approved: rulesOf(i).map((x) => x.id).filter((k) => !((i.edits || {}).removedTerms || {})[k]) })), false, keep.filter((i) => i.status === "done")); };
  const header = (
    <div className="fhead">
      <div className="fbc"><span className="bc-cur">{mode === "csv" ? "Import CSV File" : mode === "amend" ? "Upload amendment" : "Add Contract"}</span></div>
      <div className="fhead-r">
        <button className="cancel" onClick={onCancel}>Cancel</button>
        {!idle && <button className="btn primary" disabled={!canContinue || !canPublish} title={!canContinue ? "Wait for every contract to finish reading" : canPublish ? (blocking.length ? `${blocking.length} contract${blocking.length === 1 ? "" : "s"} with missing fields will not be published` : "") : "Complete the highlighted fields first"} onClick={() => setConfirm(true)}>{mode === "amend" ? "Save as new version" : `Publish ${ready.length || included.length} contract${(ready.length || included.length) === 1 ? "" : "s"}`}</button>}
      </div>
    </div>
  );

  const totalRules = ready.reduce((s2, i) => s2 + (i.amend ? 0 : rulesOf(i).filter((x) => !((i.edits || {}).removedTerms || {})[x.id]).length), 0);
  const madeRules = totalRules;
  const confirmModal = confirm && (
    <DSModal width={560} title={mode === "amend" ? "Save amendment as a new version?" : `Publish ${ready.length} contract${ready.length === 1 ? "" : "s"}?`} onClose={() => setConfirm(false)}
      tertiary={{ label: "Cancel", onClick: () => setConfirm(false) }} primary={{ label: mode === "amend" ? "Save as new version" : `Publish ${ready.length || included.length} contract${(ready.length || included.length) === 1 ? "" : "s"}`, disabled: !ready.length, onClick: () => { setConfirm(false); doPublish(); } }}>
      <p className="acm-p">{mode === "amend" ? "The kept changes are saved on the base contract as its next version. Claims priced from now on use the new version." : "Each contract is added to the repository with its rates and provisions."}</p>
      {mode !== "amend" && (
        <div className="cf-list">
          {doneItems.map((i) => {
            const c = applyEdits(i.result.contract, withKept(i.edits, i.amend));
            const miss = pendingOf(i) > 0;
            return (
              <label key={i.id} className={"cf-row" + (excluded[i.id] || miss ? " off" : "")}>
                <input type="checkbox" checked={!excluded[i.id] && !miss} disabled={miss} onChange={(e) => setExcluded({ ...excluded, [i.id]: !e.target.checked })} />
                <span className="grow"><span className="b">{c.number}</span> <span className="muted">{c.masterPayer}</span><span className="muted small cf-sub">{miss ? `Not published: ${pendingOf(i)} field${pendingOf(i) === 1 ? " needs" : "s need"} manual entry` : `${c.rows.length} rates, ${c.terms.length} provisions`}</span></span>
              </label>
            );
          })}
        </div>
      )}
      {mode !== "amend" && totalRules > 0 && <div className="note"><Info size={14} /><span>{totalRules} provision{totalRules === 1 ? "" : "s"} will be active in Automations once published. Delete a provision to leave it out.</span></div>}
    </DSModal>
  );

  if (idle) return (
    <div className="flowwrap">
      {header}
      <div className="emptyfull" onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); addFiles(e.dataTransfer.files); }}>
        <div className="emptyicon"><FileText size={28} /></div>
        <div className="h2">{mode === "csv" ? "Import a fee schedule CSV" : "Add contracts to the repository"}</div>
        <p className="muted emptycopy">{mode === "csv" ? "Athelas AI maps the columns in your CSV to rate rows. You review everything next to the source before it is published." : "Drop one or several payer contract PDFs. You see the pages as you scan them, Athelas AI pulls out each payer, the rates and the terms, and you review every contract next to its document before publishing them together."}</p>
        <div className="dropbox">
          <Upload size={22} />
          <div className="b">{mode === "csv" ? "Drop a CSV file here" : "Drop contract PDFs here"}</div>
          <div className="muted small">{mode === "csv" ? "CSV, up to 25 MB" : "Several files at once. PDF with a text layer, any length, up to 25 MB each"}</div>
          <input ref={fileRef} type="file" multiple accept={mode === "csv" ? ".csv" : ".pdf,.csv,.txt"} hidden onChange={(e) => { addFiles(e.target.files); e.target.value = ""; }} />
          <div className="row gap"><button className="btn" onClick={() => fileRef.current.click()}>Choose files</button>
            {mode !== "csv" && <button className="btn primary" onClick={addSamples}>Use 3 sample contracts</button>}</div>
        </div>
        <div className="muted small">The sample contracts are fictional. Claims in this demo are tied to the Cascadia sample.</div>
      </div>
    </div>
  );

  return (
    <div className="flowwrap">
      {header}
      {confirmModal}
      {step === 2 ? (
        <div className="flowbody"><div className="apcol wide">
          <div className="aibanner">
            <Sparkles size={16} />
            <div className="grow"><div className="b">{canPublish ? `${included.length} contract${included.length === 1 ? " is" : "s are"} ready to publish` : blocking.length ? `${blocking.length} contract${blocking.length === 1 ? " needs" : "s need"} a decision before you publish` : "Select the contracts you want to publish"}</div>
              <div className="muted small">Publishing adds each contract to the repository with its rates and terms. Select a row to go back and review that contract.{rulesOpen > 0 ? ` ${rulesOpen} proposed rule${rulesOpen === 1 ? " is" : "s are"} not being created, so ${rulesOpen === 1 ? "it" : "they"} will not affect expected allowed.` : ""}</div></div>
            {rulesOpen > 0 && <button className="btn primary approve-all" onClick={approveAllEverywhere}>Create all</button>}
          </div>
          <div className="tblwrap"><table className="tbl">
            <thead><tr><th style={{ width: 36 }}></th><th>Contract</th><th>Payer</th><th>File</th><th className="r">Pages</th><th className="r">Rates</th><th className="r">Terms</th><th>Rules</th><th>Status</th></tr></thead>
            <tbody>{items.map((it) => {
              const c = it.result ? it.result.contract : null; const pn = pendingOf(it);
              return (
                <tr key={it.id} className="clickrow" onClick={() => { setSel(it.id); setStep(1); }}>
                  <td onClick={(e) => e.stopPropagation()}><input type="checkbox" aria-label={"Include " + it.name} disabled={it.status !== "done"} checked={it.status === "done" && !excluded[it.id]} onChange={(e) => setExcluded({ ...excluded, [it.id]: !e.target.checked })} /></td>
                  <td className="b">{c ? c.number : "n/a"}</td><td>{c ? c.masterPayer : ""}</td><td><Cut w={230}>{it.name}</Cut></td>
                  <td className="r">{it.viewer && it.viewer.kind === "pdf" ? it.viewer.index.pages.length : "n/a"}</td><td className="r">{c ? c.rows.length : "n/a"}</td><td className="r">{c ? c.terms.length : "n/a"}</td>
                  <td>{it.status !== "done" ? "" : rulesOf(it).length ? (rulesOf(it).every((x) => it.rules[x.id]) ? <Chip tone="grey">{rulesOf(it).length} as drafts</Chip> : <Chip tone="grey">{rulesOf(it).filter((x) => it.rules[x.id]).length} of {rulesOf(it).length} as drafts</Chip>) : <span className="muted">None</span>}</td>
                  <td>{it.status === "error" ? <Chip tone="rust">Could not be read</Chip> : pn > 0 ? <Chip tone="amber">{pn} to review</Chip> : <Chip tone="moss">Ready</Chip>}</td>
                </tr>
              );
            })}</tbody></table></div>
        </div></div>
      ) : (
        <div className="cbody" ref={bodyRef}>
          <div className="clist" onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); addFiles(e.dataTransfer.files); }}>
            <div className="clist-h">Contracts <span className="cnt">{items.length}</span></div>
            {items.map((it) => (
              <div key={it.id} className={"citem" + (sel === it.id ? " on" : "")}>
                <button className="citem-b" title={it.name} onClick={() => { setSel(it.id); setTimeout(() => { const el = document.getElementById("cv-" + it.id); if (el && el.scrollIntoView) el.scrollIntoView({ block: "start", behavior: "smooth" }); }, 30); }}>{statusIcon(it)}<span className="ct"><span className="c1 ellip">{label(it)}</span><span className="c2">{sub(it)}</span></span></button>
                <button className="citem-x" aria-label={"Remove " + it.name} onClick={() => removeItem(it.id)}><X size={14} /></button>
              </div>
            ))}
            <div className="clist-foot">
              <input ref={moreRef} type="file" multiple accept=".pdf,.csv,.txt" hidden onChange={(e) => { addFiles(e.target.files); e.target.value = ""; }} />
              <button className="clist-add" onClick={() => moreRef.current.click()}><Plus size={16} />Add contracts</button>
            </div>
          </div>

          <div className="cmid" style={midW ? { flex: `0 0 ${midW}px` } : undefined}>
            {items.map((it) => (
              <div key={it.id} id={"cv-" + it.id} className={"cv" + (it.id === sel ? " on" : "")} onMouseDown={() => { if (it.id !== sel) setSel(it.id); }} onFocusCapture={() => { if (it.id !== sel) setSel(it.id); }}>
            {it.status === "error" && (
              <div className="errbox card"><AlertTriangle size={18} className="warnc" /><div className="grow"><div className="b">This contract could not be read</div><div className="muted">{it.name}: {it.error}</div></div>
                <div className="row gap"><button className="btn" onClick={() => retryItem(it)}>Try again</button><button className="btn" onClick={() => removeItem(it.id)}>Remove</button></div></div>
            )}
            {it && (it.status === "queued" || it.status === "reading") && (
              <>
                <div className="chead">{it.name}</div>
                <div className="card stages">
                  <div className="h3">{it.status === "queued" ? "Waiting to start" : "Athelas AI is reading the contract"}</div>
                  {it.steps.map((s, i) => (
                    <div key={i} className={"stage" + (i < it.stage ? " done" : i === it.stage ? " cur" : "")}>
                      {i < it.stage ? <CheckCircle2 size={16} /> : i === it.stage ? <Loader2 size={16} className="spin" /> : <span className="dot" />}{s}
                    </div>
                  ))}
                </div>
              </>
            )}
            {it.status === "done" && it.result && it.result.contract && (
              <>
                <ContractReview key={it.id} aiTermId={aiEdit && aiEdit.itemId === it.id ? aiEdit.termId : null} onAiEdit={(tid) => { if (!tid) { setAiEdit(null); return; } const snap = ((it.edits || {}).terms || {})[tid]; setAiEdit({ itemId: it.id, termId: tid, snap: snap ? { ...snap } : null }); setDocTab("edit"); }} cur={it} contract={it.result && it.result.contract} viewer={it.id === sel ? viewer : null} focus={it.id === sel ? focus : null} point={point} rowAnchor={(row) => rowAnchorFor(row, it.result && it.result.contract, it)} patch={patch} ruleList={it.amend || !(it.result && it.result.contract) ? [] : it.result.contract.terms.filter(isRuleable)} onPreview={ruleOnPreview} />
              </>
            )}
              </div>
            ))}
          </div>

          <div className="csplit" role="separator" aria-orientation="vertical" aria-label="Resize the document preview" tabIndex={0} aria-valuenow={midW || undefined} onPointerDown={startDrag} onKeyDown={keyDrag} onDoubleClick={() => setMidW(null)} title="Drag to resize. Double-click to reset."><span /></div>
          <div className={"cdoc" + (aiEdit ? " editing" : "")}>
            {aiEdit && (() => {
              const it = items.find((x) => x.id === aiEdit.itemId);
              const cv = it && it.result ? applyEdits(it.result.contract, withKept(it.edits, it.amend)) : null;
              const term = cv ? cv.terms.find((x) => x.id === aiEdit.termId) : null;
              if (!term) return null;
              const setT = (fn) => patch(it.id, (x) => { const tt = { ...((x.edits || {}).terms || {}) }; const v = fn(tt[term.id]); if (v == null) delete tt[term.id]; else tt[term.id] = v; return { edits: { ...(x.edits || {}), terms: tt } }; });
              return (
                <>
                  <div className="cdoc-tabs"><div className="bd-tl" role="tablist">{[["pdf", "Contract PDF"], ["edit", "Edit provision"]].map(([k, l]) => <button key={k} type="button" role="tab" aria-selected={docTab === k} className={"bd-t" + (docTab === k ? " on" : "")} onClick={() => setDocTab(k)}>{l}</button>)}</div><span className="grow" /><button className="bd-rail-b" aria-label="Close editing" onClick={() => setAiEdit(null)}><X size={16} /></button></div>
                  {docTab === "edit" && <ProvEditPanel term={term} contract={cv} onChange={(p) => setT((cur0) => ({ ...(cur0 || {}), ...p }))} onCancel={() => { setT(() => aiEdit.snap); setAiEdit(null); }} onSave={() => { setAiEdit(null); }} />}
                </>
              );
            })()}
            {(!aiEdit || docTab === "pdf") && viewer && viewer.kind === "pdf" && <PdfReader key={cur.id} item={cur} rectsByPage={rectsByPage} focusPage={pdfHit ? pdfHit.page : null} nonce={focus ? focus.nonce : 0} />}
            {(!aiEdit || docTab === "pdf") && viewer && viewer.kind === "text" && <DocPane text={text} marks={marks} activeIdx={textMark ? 1000 : -1} shownIdx={baseMarks.map((m) => m.idx)} nonce={focus ? focus.nonce : 0} title="" pdfName={cur.name} zoom={100} />}
            {!viewer && <div className="docscroll"><div className="paper pdfcard">{cur && cur.status === "error" ? <FileText size={28} /> : <Loader2 size={22} className="spin" />}<div className="muted">{cur && cur.status === "error" ? "No preview available" : "Opening the document"}</div></div></div>}
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================
   Contracts page
   ============================================================ */
function AddContractButton({ onAdd, onImport }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return;
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const k = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", h); document.addEventListener("keydown", k);
    return () => { document.removeEventListener("mousedown", h); document.removeEventListener("keydown", k); };
  }, [open]);
  return (
    <div className="sbtn-wrap" ref={ref}>
      <div className="sbtn">
        <button className="sbtn-main" onClick={onAdd}><Plus size={16} />Add Contract</button>
        <button className="sbtn-caret" aria-haspopup="menu" aria-expanded={open} aria-label="More ways to add contracts" onClick={() => setOpen(!open)}><ChevronDown size={16} /></button>
      </div>
      {open && <div className="menu" role="menu"><button role="menuitem" className="menu-i" onClick={() => { setOpen(false); onImport(); }}><Upload size={16} />Import CSV File</button></div>}
    </div>
  );
}

const COLS = [["payer", "Payer"], ["group", "Payer group"], ["ptype", "Plan type"], ["plan", "Plan"], ["svc", "Service"], ["cpt", "CPT"], ["method", "Method"], ["fs", "Fee schedule"], ["rate", "Rate"], ["exp", "Expected allowed"], ["fac", "Facility"], ["state", "State"], ["units", "Units"], ["appt", "Appt type"], ["year", "Rate year"], ["start", "Start"], ["end", "End"]];
const RIGHT = { fs: 1, rate: 1, exp: 1 };
const toneOf = (g) => (g === "Commercial" ? "teal" : g === "Medicare" ? "navy" : g === "Medicaid" ? "plum" : "grey");
const Cut = ({ children, w = 240 }) => <span className="cut" style={{ maxWidth: w }} title={typeof children === "string" ? children : undefined}>{children}</span>;
function formulaOf(r, c, calc) {
  if (calc.amount == null) return "";
  const parts = [];
  calc.steps.forEach((s) => {
    if (s.k === "fs") parts.push(fmt(s.value));
    else if (s.k === "disc") parts.push(r.discount + "%");
    else if (s.k === "flat" || s.k === "unit") parts.push(fmt(s.value));
    else if (s.k === "esc" && s.active) parts.push((1 + c.escalatorPct / 100).toFixed(3));
    else if (s.k === "pta" && s.active) parts.push(c.ptaPct + "%");
  });
  return parts.length < 2 ? "" : parts.join(" \u00d7 ") + " = " + fmt(calc.amount);
}
/* Hover card on the Expected allowed amount: shows how the number was built (Allison's comment on the PM doc) */
function CalcHover({ r, c, on }) {
  const [pos, setPos] = useState(null);
  const ref = useRef(null);
  const calc = calcUnit(r, c, TODAY, on, false);
  const show = () => {
    const el = ref.current; if (!el) return;
    const b = el.getBoundingClientRect(); const W = 330;
    const below = window.innerHeight - b.bottom > 330;
    setPos({ left: Math.max(8, Math.min(window.innerWidth - W - 8, b.right - W)), top: below ? b.bottom + 6 : "auto", bottom: below ? "auto" : window.innerHeight - b.top + 6 });
  };
  const note = r.method === "per_visit" ? "Paid once per visit, whatever the number of units." : calc.amount == null ? "" : ["case_rate", "per_diem", "per_code", "other"].includes(r.method) ? "Paid as written in the contract." : "Per claim line: this amount \u00d7 the units billed.";
  return (
    <span className="hovr" ref={ref} tabIndex={0} onMouseEnter={show} onMouseLeave={() => setPos(null)} onFocus={show} onBlur={() => setPos(null)}>
      {calc.amount == null ? <span className="muted">n/a</span> : <span className="b">{fmt(calc.amount)}<span className="sub">{unitSuffix(r)}</span></span>}
      {pos && (
        <span className="calc-pop" role="tooltip" style={{ left: pos.left, top: pos.top, bottom: pos.bottom }} onClick={(e) => e.stopPropagation()}>
          <span className="cp-h">How this was calculated</span>
          {formulaOf(r, c, calc) && <span className="cp-f">{formulaOf(r, c, calc)}</span>}
          {calc.steps.map((s, i) => (
            <span key={i} className={"cp-row" + (s.rule && !s.active ? " off" : "")}>
              <span className="cp-l"><span className="b">{s.label}</span><span className="muted">{s.note}</span></span>
              {s.rule && <Chip tone={s.active && !s.draft ? "moss" : "grey"}>{s.active ? (s.draft ? "Draft rule" : "Rule on") : "Rule off"}</Chip>}
              <span className="cp-v">{fmt(s.value)}</span>
            </span>
          ))}
          <span className="cp-t"><span>Expected allowed</span><span>{fmt(calc.amount)}</span></span>
          {note && <span className="cp-n">{note}</span>}
          {calc.steps.some((s) => s.draft) && <span className="cp-n">Draft rules are included in this estimate until you activate or remove them in Rules.</span>}
          <span className="cp-n">Select the row to try other service dates or a PTA.</span>
        </span>
      )}
    </span>
  );
}
const CELLS = {
  payer: (r) => r.payer,
  group: (r) => <Chip tone={toneOf(r.payerGroup)}>{r.payerGroup}</Chip>,
  ptype: (r) => <Cut w={200}>{r.planType}</Cut>, plan: (r) => <span className="b"><Cut w={200}>{r.plan}</Cut></span>, svc: (r) => <Cut w={260}>{r.svc || ""}</Cut>,
  cpt: (r) => <Cut w={170}>{r.cpt}</Cut>, method: (r) => METHOD[r.method] || r.method,
  fs: (r) => (r.base != null ? fmt(r.base) : r.basis ? <Cut w={190}>{r.basis}</Cut> : "n/a"),
  rate: (r) => (r.flat != null ? fmt(r.flat) : r.discount != null ? r.discount + "%" : "n/a"),
  exp: (r, c, on) => <CalcHover r={r} c={c} on={on} />,
  fac: (r) => r.facility, state: (r) => r.state, units: (r) => r.units, appt: (r) => r.apptType,
  year: (r) => (r.year ? "Year " + r.year : "n/a"),
  start: (r) => <span className="nowrap">{fmtDate(r.start) || "n/a"}</span>, end: (r) => <span className="nowrap">{fmtDate(r.end) || "n/a"}</span>,
};
function usePop(open, close) {
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return;
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) close(); };
    const k = (e) => { if (e.key === "Escape") close(); };
    document.addEventListener("mousedown", h); document.addEventListener("keydown", k);
    return () => { document.removeEventListener("mousedown", h); document.removeEventListener("keydown", k); };
  }, [open]);
  return ref;
}

/* ============================================================
   Fee schedules: loading a schedule by itself, with its own QA
   ============================================================ */
const normName = (s) => String(s || "").toLowerCase().replace(/\.(csv|txt|tsv)$/i, "").replace(/[_-]+/g, " ").replace(/\b(19|20)\d\d\b/g, " ").replace(/\b(the|fee|schedules?|csv)\b/g, " ").replace(/[^a-z ]/g, " ").replace(/\s+/g, " ").trim();
const sameSched = (a, b) => { const x = normName(a), y = normName(b); return !!x && !!y && (x.includes(y) || y.includes(x)); };
const nameFromFile = (n) => String(n || "").replace(/\.(csv|txt|tsv)$/i, "").replace(/[_]+/g, " ").replace(/\s+/g, " ").trim();
const yearDate = (s) => { const m = String(s || "").match(/\b((?:19|20)\d\d)\b/); return m ? m[1] + "-01-01" : ""; };
function parseCsv(text) {
  const src = String(text || "").replace(/^\uFEFF/, "");
  const first = src.split(/\r?\n/)[0] || "";
  const delim = [",", "\t", ";", "|"].map((d) => [d, first.split(d).length - 1]).sort((a, b) => b[1] - a[1])[0][0];
  const rows = []; let row = [], cell = "", q = false;
  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (q) { if (ch === '"' && src[i + 1] === '"') { cell += '"'; i++; } else if (ch === '"') q = false; else cell += ch; }
    else if (ch === '"') q = true;
    else if (ch === delim) { row.push(cell); cell = ""; }
    else if (ch === "\n" || ch === "\r") { if (ch === "\r" && src[i + 1] === "\n") i++; row.push(cell); rows.push(row); row = []; cell = ""; }
    else cell += ch;
  }
  if (cell !== "" || row.length) { row.push(cell); rows.push(row); }
  return rows.filter((r) => r.some((c) => String(c).trim()));
}
const normHdr = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
function parseFeeCsv(text) {
  const rows = parseCsv(text);
  if (rows.length < 2) return { error: "The file has no data rows." };
  const hdr = rows[0];
  const find = (re, skip = []) => hdr.findIndex((h, i) => !skip.includes(i) && re.test(normHdr(h)));
  const cpt = find(/^(cpt|hcpcs|procedure|proc|code)\b|cpt code|procedure code|service code/);
  const amt = find(/allowed|amount|rate|fee|price|payment|reimb/, [cpt]);
  const desc = find(/desc|service name|^service$|^name$/, [cpt, amt]);
  const date = find(/effective|eff date|start/, [cpt, amt, desc]);
  if (cpt < 0 || amt < 0) return { error: `Could not find ${cpt < 0 ? "a CPT code column" : "an amount column"}. The columns in this file are: ${hdr.join(", ")}.` };
  const items = rows.slice(1).map((r, i) => {
    const raw = String(r[amt] == null ? "" : r[amt]).trim();
    const amount = raw === "" ? NaN : Number(raw.replace(/[$,\s]/g, ""));
    return { n: i + 2, cpt: String(r[cpt] || "").trim().toUpperCase(), desc: desc >= 0 ? String(r[desc] || "").trim() : "", raw, amount, date: date >= 0 ? String(r[date] || "").trim() : "" };
  });
  return { header: hdr, map: { cpt, amt, desc, date }, items, dateGuess: (items.find((x) => /^\d{4}-\d{2}-\d{2}$/.test(x.date)) || {}).date || "" };
}
function findPrevSchedule(name, eff, existing) {
  const same = (existing || []).filter((s) => s.name !== name && sameSched(s.name, name) && (!eff || !s.effective || s.effective < eff));
  return same.sort((a, b) => (b.effective || "").localeCompare(a.effective || ""))[0] || null;
}
/* QA for a fee schedule load. Every finding is either a check or a suggested action with an optional fix. */
function qaFee(parsed, name, eff, existing) {
  const items = parsed.items, checks = [], actions = [], flags = {};
  const flag = (i, tag) => { (flags[i] = flags[i] || []).push(tag); };
  const prev = findPrevSchedule(name, eff, existing);
  const validCode = (c) => /^([0-9]{5}|[A-Z][0-9]{4})$/.test(c);
  const hdr = parsed.header, m = parsed.map;
  checks.push({ id: "cols", label: "Column mapping", detail: `CPT is "${hdr[m.cpt]}", amount is "${hdr[m.amt]}"${m.desc >= 0 ? `, description is "${hdr[m.desc]}"` : ""}${m.date >= 0 ? `, effective date is "${hdr[m.date]}"` : ""}`, ok: true, rows: [] });
  const bad = items.map((x, i) => (!validCode(x.cpt) || !(x.amount > 0) ? i : -1)).filter((i) => i >= 0);
  bad.forEach((i) => flag(i, !validCode(items[i].cpt) ? "Invalid code" : "Unreadable amount"));
  if (bad.length) actions.push({ id: "bad", label: `${bad.length} row${bad.length > 1 ? "s" : ""} could not be read`, detail: `Rows ${bad.map((i) => items[i].n).join(", ")} have a code that is not a CPT or HCPCS code, or an amount that is not a positive number. Leave them out of the schedule.`, rows: bad, drop: bad, label2: "Exclude" });
  else checks.push({ id: "valid", label: "Codes and amounts", detail: `All ${items.length} rows have a valid code and a positive amount`, ok: true, rows: [] });
  const good = items.map((x, i) => i).filter((i) => !bad.includes(i));
  // duplicates
  const byCode = {}; good.forEach((i) => { (byCode[items[i].cpt] = byCode[items[i].cpt] || []).push(i); });
  const dups = Object.entries(byCode).filter(([, ix]) => ix.length > 1);
  dups.forEach(([code, ix]) => {
    ix.forEach((i) => flag(i, "Duplicate"));
    const amts = [...new Set(ix.map((i) => items[i].amount))];
    const pv = prev && prev.amounts[code] != null ? prev.amounts[code] : null;
    const keep = amts.length === 1 ? ix[0] : ix.slice().sort((a, b) => (pv != null ? Math.abs(items[a].amount - pv) - Math.abs(items[b].amount - pv) : items[a].amount - items[b].amount))[0];
    const drop = ix.filter((i) => i !== keep);
    actions.push({ id: "dup-" + code, label: amts.length === 1 ? `CPT ${code} appears ${ix.length} times with the same amount` : `CPT ${code} appears ${ix.length} times with different amounts`, detail: amts.length === 1 ? `Keep one row and remove the repeats.` : `${amts.map((a) => fmt(a)).join(" and ")}. Keep ${fmt(items[keep].amount)}${pv != null ? `, which is closest to the earlier ${fmt(pv)}` : ", the lower amount"}, and exclude the other.`, rows: ix, drop });
  });
  if (!dups.length) checks.push({ id: "dups", label: "Duplicates", detail: "Every CPT code appears once", ok: true, rows: [] });
  // charge master coverage
  const unknown = good.filter((i) => CHARGE[items[i].cpt] == null);
  unknown.forEach((i) => flag(i, "Not on charge master"));
  if (unknown.length) actions.push({ id: "unk", label: `${unknown.length === 1 ? "CPT " + items[unknown[0]].cpt + " is" : unknown.length + " codes are"} not on the charge master`, detail: `${[...new Set(unknown.map((i) => items[i].cpt))].join(", ")} cannot be billed from this practice's charge master, so no claim would use ${unknown.length === 1 ? "it" : "them"}. Exclude ${unknown.length === 1 ? "it" : "them"}.`, rows: unknown, drop: unknown });
  const have = new Set(good.map((i) => items[i].cpt));
  const missing = Object.keys(CHARGE).filter((c) => !have.has(c));
  if (missing.length) actions.push({ id: "miss", label: `${missing.length} charge master code${missing.length > 1 ? "s are" : " is"} missing`, detail: `${missing.join(", ")} ${missing.length > 1 ? "have" : "has"} no amount in this file. Publish anyway and expected allowed stays n/a for ${missing.length > 1 ? "them" : "it"} until ${missing.length > 1 ? "they are" : "it is"} added.`, rows: [] });
  else checks.push({ id: "cov", label: "Charge master coverage", detail: `All ${Object.keys(CHARGE).length} charge master codes have an amount`, ok: true, rows: [] });
  const out = new Set([...unknown, ...actions.filter((a) => a.id.startsWith("dup-")).flatMap((a) => a.drop || [])]);
  const live = good.filter((i) => !out.has(i));
  // amounts above billed charges
  const over = live.filter((i) => CHARGE[items[i].cpt] != null && items[i].amount > CHARGE[items[i].cpt]);
  over.forEach((i) => flag(i, "Above charge"));
  if (over.length) actions.push({ id: "over", label: `${over.length} amount${over.length > 1 ? "s are" : " is"} above the billed charge`, detail: `${over.map((i) => `${items[i].cpt} is ${fmt(items[i].amount)} against a charge of ${fmt(CHARGE[items[i].cpt])}`).join("; ")}. A payer would not pay more than the charge. Confirm ${over.length > 1 ? "they are" : "it is"} correct.`, rows: over });
  // change against the earlier version
  if (prev) {
    const moves = live.filter((i) => prev.amounts[items[i].cpt] != null).map((i) => ({ i, pv: prev.amounts[items[i].cpt], ch: (items[i].amount - prev.amounts[items[i].cpt]) / prev.amounts[items[i].cpt] }));
    moves.forEach((x) => { items[x.i].prev = x.pv; items[x.i].change = x.ch; });
    const odd = moves.filter((x) => Math.abs(x.ch) > 0.15);
    const rest = moves.filter((x) => Math.abs(x.ch) <= 0.15);
    const avg = rest.length ? rest.reduce((s, x) => s + x.ch, 0) / rest.length : 0;
    odd.forEach((x) => flag(x.i, (x.ch > 0 ? "+" : "") + Math.round(x.ch * 100) + "%"));
    odd.forEach((x) => actions.push({ id: "chg-" + items[x.i].cpt, label: `CPT ${items[x.i].cpt} ${x.ch > 0 ? "rose" : "fell"} ${Math.abs(Math.round(x.ch * 100))}%`, detail: `${fmt(x.pv)} in ${prev.name} and ${fmt(items[x.i].amount)} here. ${rest.length ? `The other ${rest.length} code${rest.length > 1 ? "s" : ""} moved ${(avg * 100).toFixed(1)}% on average. ` : ""}Confirm the new amount before it is used to calculate expected allowed.`, rows: [x.i] }));
    checks.push({ id: "chg", label: "Change from the earlier version", detail: `${moves.length} codes compared with ${prev.name}. ${odd.length ? `${rest.length} moved ${(avg * 100).toFixed(1)}% on average and ${odd.length} moved more than 15%` : `Average change ${(avg * 100).toFixed(1)}%`}`, ok: true, rows: [] });
  } else checks.push({ id: "chg", label: "Earlier version", detail: "No earlier version of this schedule is on file, so there is nothing to compare against", ok: true, rows: [] });
  return { checks, actions, flags, prev, codes: have.size };
}
function unresolvedBases(contracts, schedules) {
  const out = {};
  contracts.forEach((c) => c.rows.forEach((r) => {
    if (r.method !== "percent_of_fee_schedule" || r.base != null || !r.basis) return;
    if ((schedules || []).some((s) => sameSched(s.name, r.basis))) return;
    const nice = String(r.basis).replace(/^the\s+/i, "").replace(/^./, (ch) => ch.toUpperCase());
    const o = out[nice] || (out[nice] = { basis: nice, numbers: [], rows: 0 });
    if (!o.numbers.includes(c.number)) o.numbers.push(c.number); o.rows++;
  }));
  return Object.values(out);
}
/* a loaded schedule fills in rates that pointed at it: one row per CPT code when the contract gave no code */
function resolveContracts(contracts, schedules) {
  if (!schedules || !schedules.length) return contracts;
  return contracts.map((c) => {
    let changed = false;
    const rows = c.rows.flatMap((r) => {
      if (r.method !== "percent_of_fee_schedule" || r.base != null || !r.basis) return [r];
      const s = schedules.find((x) => sameSched(x.name, r.basis));
      if (!s) return [r];
      changed = true;
      if (/^\d{5}$/.test(r.cpt)) return s.amounts[r.cpt] != null ? [{ ...r, base: s.amounts[r.cpt], basisResolved: s.name }] : [r];
      return Object.keys(s.amounts).map((cpt) => ({ ...r, id: r.id + "-" + cpt, cpt, svc: CPT[cpt] || cpt, base: s.amounts[cpt], basisResolved: s.name }));
    });
    return changed ? { ...c, rows } : c;
  });
}
const FEE_TEMPLATE = "CPT Code,Description,Allowed Amount,Effective Date\n97110,Therapeutic exercise,0.00,2026-01-01\n97140,Manual therapy,0.00,2026-01-01\n";
const NW_FEE_CSV = "CPT Code,Description,Allowed Amount,Effective Date\n97110,Therapeutic exercise,45.20,2025-07-01\n97140,Manual therapy,42.60,2025-07-01\n97530,Therapeutic activities,49.10,2025-07-01\n97112,Neuromuscular re-education,47.30,2025-07-01\n97161,PT evaluation low complexity,139.00,2025-07-01\n";
const CASC_FEE_CSV = "CPT Code,Description,Allowed Amount,Effective Date\n97110,Therapeutic exercise,43.05,2026-01-01\n97140,Manual therapy,54.60,2026-01-01\n97112,Neuromuscular re-education,47.15,2026-01-01\n97161,PT evaluation low complexity,141.45,2026-01-01\n97110,Therapeutic exercise,430.50,2026-01-01\n97999,Unlisted physical medicine service,60.00,2026-01-01\n";
const FEE_SAMPLES = [
  { key: "nw", name: "Northwind_Standard_Fee_Schedule_2025.csv", text: NW_FEE_CSV, label: "Northwind Standard Fee Schedule", note: "clean file" },
  { key: "casc", name: "Cascadia_Mutual_Health_Outpatient_Therapy_Fee_Schedule_2026.csv", text: CASC_FEE_CSV, label: "Cascadia 2026 update", note: "has problems" },
];

function FeeScheduleFlow({ hint, existing, contracts, schedules, onCancel, onPublish, setAiHook }) {
  const [file, setFile] = useState(null);
  const [name, setName] = useState("");
  const [eff, setEff] = useState("");
  const [accepted, setAccepted] = useState({});
  const [focus, setFocus] = useState(null);
  const [menu, setMenu] = useState(false);
  const [open, setOpen] = useState(true);
  const fileRef = useRef(null), menuRef = useRef(null), rowEls = useRef({});
  useEffect(() => {
    if (!menu) return;
    const h = (e) => { if (menuRef.current && !menuRef.current.contains(e.target)) setMenu(false); };
    const k = (e) => { if (e.key === "Escape") setMenu(false); };
    document.addEventListener("mousedown", h); document.addEventListener("keydown", k);
    return () => { document.removeEventListener("mousedown", h); document.removeEventListener("keydown", k); };
  }, [menu]);

  const load = (f) => {
    const parsed = parseFeeCsv(f.text);
    setFile({ name: f.name, parsed });
    setName(hint && parsed.items && !sameSched(nameFromFile(f.name), hint) ? hint : nameFromFile(f.name));
    setEff(parsed.dateGuess || yearDate(f.name));
    setAccepted({}); setFocus(null);
  };
  const onFile = (f) => { if (!f) return; const rd = new FileReader(); rd.onload = () => load({ name: f.name, text: String(rd.result) }); rd.readAsText(f); };
  const parsed = file ? file.parsed : null;
  const ok = !!parsed && !parsed.error;
  const qa = useMemo(() => (ok ? qaFee(parsed, name, eff, existing) : null), [file, name, eff, existing]);
  const dropped = new Set(qa ? qa.actions.filter((a) => accepted[a.id] && a.drop).flatMap((a) => a.drop) : []);
  const pending = qa ? qa.actions.filter((a) => !accepted[a.id]).length : 0;
  const finalItems = ok ? parsed.items.filter((x, i) => !dropped.has(i) && /^([0-9]{5}|[A-Z][0-9]{4})$/.test(x.cpt) && x.amount > 0) : [];
  const amounts = {}; finalItems.forEach((x) => { amounts[x.cpt] = x.amount; });
  const impact = ok ? contracts.flatMap((c) => c.rows.filter((r) => r.method === "percent_of_fee_schedule" && r.base == null && r.basis && sameSched(r.basis, name)).map(() => c.number)) : [];
  const impactNums = [...new Set(impact)];
  const canPublish = ok && pending === 0 && !!name.trim() && finalItems.length > 0;
  const focusRows = focus ? new Set(focus.rows) : new Set();
  useEffect(() => { if (focus && focus.rows.length && rowEls.current[focus.rows[0]] && rowEls.current[focus.rows[0]].scrollIntoView) rowEls.current[focus.rows[0]].scrollIntoView({ block: "center", behavior: "smooth" }); }, [focus]);

  useEffect(() => {
    if (!ok) { setAiHook({ context: "The user is loading a fee schedule on its own, as a CSV with CPT codes and allowed amounts. The loader checks the columns, code format, duplicates, coverage against the practice charge master, amounts above billed charges, and change from the earlier version of the same schedule. Each finding is a suggested action the user accepts before publishing. A published schedule fills in expected allowed for contract rates that point at it by name." + (hint ? ` Contracts currently refer to a schedule called ${hint} that is not loaded.` : ""), prompts: [{ q: "What columns does the file need?" }, { q: "What does the QA check?" }] }); return; }
    setAiHook({ context: `Fee schedule being loaded: ${name}, effective ${eff || "unknown"}, ${parsed.items.length} rows read. Findings: ${qa.actions.map((a) => a.label + ". " + a.detail + (accepted[a.id] ? " (accepted)" : " (open)")).join(" | ") || "none"}. Checks passed: ${qa.checks.map((c) => c.label + ": " + c.detail).join(" | ")}. Earlier version: ${qa.prev ? qa.prev.name : "none"}. Contracts that would be filled in by publishing: ${impactNums.join(", ") || "none"}.`, prompts: [{ q: "Which items need my review?" }, { q: "Why were these rows flagged?" }, { q: "What changes when I publish?" }] });
  }, [file, name, eff, pending]);

  const header = (
    <div className="fhead">
      <div className="fbc"><span className="bc-cur">Add Fee Schedule</span></div>
      <div className="fhead-r">
        <div className="stepwrap" ref={menuRef}>
          <button className="stepbtn" aria-haspopup="menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>{file ? 2 : 1} of 2: {file ? "Review and publish" : "Upload"}<ChevronDown size={14} /></button>
          {menu && (
            <div className="menu stepmenu" role="menu">
              {["Upload", "Review and publish"].map((n, i) => (
                <button key={n} role="menuitem" className={"step-i" + ((file ? 1 : 0) === i ? " on" : "")} disabled={i === 1 && !file} onClick={() => { if (i === 0) { setFile(null); } setMenu(false); }}>
                  <span className="stepnum">{i + 1}</span><span><span className="b">{n}</span><span className="sub">{i === 0 ? (file ? "Complete" : "In progress") : file ? (canPublish ? "Ready to publish" : pending + " to review") : "Pending"}</span></span>
                </button>
              ))}
            </div>
          )}
        </div>
        <span className="vdiv" />
        <button className="cancel" onClick={onCancel}>Cancel</button>
        {file && <button className="btn primary" disabled={!canPublish} title={canPublish ? "" : "Accept the suggested actions first"} onClick={() => onPublish({ id: "fs-" + slug(name) + "-" + Date.now(), name: name.trim(), effective: eff, amounts, file: file.name, rows: finalItems.length, loadedOn: TODAY, prev: qa.prev ? qa.prev.name : null })}>Publish fee schedule</button>}
      </div>
    </div>
  );

  if (!file) return (
    <div className="flowwrap">
      {header}
      <div className="emptyfull" onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); onFile(e.dataTransfer.files[0]); }}>
        <div className="emptyicon"><FileText size={28} /></div>
        <div className="h2">Add a fee schedule</div>
        <p className="muted emptycopy">Upload a CSV with a CPT code column and an allowed amount column. We check it against your charge master and the earlier version before you publish.</p>
        {hint && <div className="banner amber nogap" style={{ maxWidth: 560 }}><Info size={16} /><span>Contracts refer to <b>{hint}</b>, which is not loaded yet. Name your file after it and expected allowed fills in.</span></div>}
        <div className="dropbox">
          <Upload size={22} />
          <div className="b">Drop a fee schedule CSV here</div>
          <div className="muted small">CSV, tab or semicolon separated. Columns are matched by name.</div>
          <input ref={fileRef} type="file" accept=".csv,.tsv,.txt" hidden onChange={(e) => { onFile(e.target.files[0]); e.target.value = ""; }} />
          <div className="row gap wrap"><button className="btn" onClick={() => fileRef.current.click()}>Choose a file</button>
            {FEE_SAMPLES.map((s) => <button key={s.key} className={"btn" + (s.key === "nw" ? " primary" : "")} onClick={() => load(s)}>Use sample: {s.label} ({s.note})</button>)}</div>
        </div>
        <button className="link" onClick={() => { const blob = new Blob([FEE_TEMPLATE], { type: "text/csv" }); const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = "fee_schedule_template.csv"; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 2000); }}>Download a CSV template</button>
      </div>
    </div>
  );

  if (parsed.error) return (
    <div className="flowwrap">{header}
      <div className="emptyfull"><div className="emptyicon bad"><AlertTriangle size={28} /></div><div className="h2">This file could not be read</div><p className="muted emptycopy">{file.name}: {parsed.error}</p><button className="btn" onClick={() => setFile(null)}>Try another file</button></div>
    </div>
  );

  return (
    <div className="flowwrap">
      {header}
      <div className="cbody">
        <div className="cmid wide2">
          <div className="chead">{name || "Fee schedule"}</div>
          <div className="muted small csub">{file.name}, {parsed.items.length} rows</div>
          <div className="card">
            <div className="fgrid"><Fld label="Fee schedule name" value={name} onChange={setName} wide /><Fld label="Effective date" value={eff} onChange={setEff} /><Fld label="CPT codes in this load" value={String(qa.codes)} readOnly /></div>
          </div>
          <div className="aisum">
            <div className="aisum-t">
              <div className="b15">{pending ? `${pending} item${pending > 1 ? "s" : ""} need${pending > 1 ? "" : "s"} your review before you publish` : "Everything checks out. This fee schedule is ready to publish"}</div>
              <div>Read {parsed.items.length} rows covering {qa.codes} CPT codes. {qa.prev ? `Compared with ${qa.prev.name}.` : "No earlier version of this schedule is on file."} Select anything below to see the rows it refers to.</div>
            </div>
            <div className="aisum-b">
              <div className="sublabel">QA Review</div>
              <div className="qalist">
                {qa.checks.map((c) => (
                  <div key={c.id} className="qacard"><CheckCircle2 size={16} className="okc" /><div className="lt"><div className="b15">{c.label}</div><div>{c.detail}</div></div></div>
                ))}
              </div>
              {qa.actions.length > 0 && <div className="sublabel">Suggested Action</div>}
              {qa.actions.map((a) => {
                const acc = !!accepted[a.id];
                return (
                  <div key={a.id} className={"actcard" + (acc ? " done" : "") + (focus && focus.id === a.id ? " on" : "")}>
                    <div className="actrow">
                      <button className="b15 plainb lt" onClick={() => setFocus({ id: a.id, rows: a.rows, nonce: Date.now() })}>{a.label}</button>
                      {acc ? <span className="tagc ok"><Check size={12} />Accepted</span> : <button className="btn outline" onClick={() => setAccepted({ ...accepted, [a.id]: true })}>{a.drop ? "Accept and exclude" : "Accept"}</button>}
                    </div>
                    <div className="b13">{a.detail}</div>
                  </div>
                );
              })}
            </div>
          </div>
          <Disclosure title="What publishing changes" count={impactNums.length ? impactNums.length + " contract" + (impactNums.length > 1 ? "s" : "") : "No contracts yet"} open={open} onToggle={() => setOpen(!open)}>
            <div className="b13 pad0">{impactNums.length ? `${impactNums.join(", ")} ${impactNums.length > 1 ? "have" : "has"} rates that point at ${name}. Publishing fills in one expected allowed amount per CPT code for them.` : "No contract rate points at this schedule by name, so nothing changes in expected allowed today. The schedule is stored and will be used when a contract refers to it."}</div>
          </Disclosure>
        </div>
        <div className="cdoc fee-prev">
          <div className="fp-h"><span className="b">Rows in the file</span><span className="muted">{finalItems.length} will be published</span></div>
          <div className="fp-b">
            <table className="tbl compact">
              <thead><tr><th>Row</th><th>CPT</th><th>Description</th><th className="r">Amount</th><th className="r">Charge master</th><th className="r">Earlier</th><th className="r">Change</th><th>Status</th></tr></thead>
              <tbody>
                {parsed.items.map((x, i) => {
                  const fl = (qa.flags[i] || []); const gone = dropped.has(i);
                  return (
                    <tr key={i} ref={(el) => { rowEls.current[i] = el; }} className={(gone ? "rm " : "") + (focusRows.has(i) ? "active" : "")}>
                      <td>{x.n}</td><td className="b">{x.cpt || "n/a"}</td><td><Cut w={180}>{x.desc || (CPT[x.cpt] || "")}</Cut></td>
                      <td className="r">{isNaN(x.amount) ? x.raw || "n/a" : fmt(x.amount)}</td><td className="r">{CHARGE[x.cpt] != null ? fmt(CHARGE[x.cpt]) : "n/a"}</td>
                      <td className="r">{x.prev != null ? fmt(x.prev) : ""}</td><td className="r">{x.change != null ? (x.change > 0 ? "+" : "") + (x.change * 100).toFixed(1) + "%" : ""}</td>
                      <td>{gone ? <Chip tone="grey">Excluded</Chip> : fl.length ? fl.map((f) => <Chip key={f} tone="amber">{f}</Chip>) : <Chip tone="moss">OK</Chip>}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Table Header (Design System 3.0): heading, one view tab, then filter, configuration, action and an inline Filled search */
function TableHeaderBar({ title, viewLabel, views, view, onView, extra, filterOn, onFilter, config, action, q, setQ }) {
  return (
    <div className="th">
      <div className="th-title">
        <div className="th-h">{title}</div>
        <div className="th-views">{(views || viewLabel) && <div className="tabs" role="tablist">{views ? views.map((v) => <button key={v.k} role="tab" aria-selected={view === v.k} className={view === v.k ? "on" : ""} onClick={() => onView(v.k)}>{v.label}</button>) : <button className="on">{viewLabel}</button>}</div>}{extra}</div>
      </div>
      <div className="hact">
        <button className={"tgl" + (filterOn ? " on" : "")} aria-label="Filters" aria-pressed={filterOn} onClick={onFilter}><ListFilter size={16} /></button>
        {config}
        {action}
        {setQ && <label className="sf"><input placeholder="Search" aria-label="Search" value={q} onChange={(e) => setQ(e.target.value)} /><Search size={16} /></label>}
      </div>
    </div>
  );
}
function FilterRow({ opts, filters, setFilters, onHide }) {
  const [open, setOpen] = useState(false);
  const ref = usePop(open, () => setOpen(false));
  const labelOf = (k, v) => { const o = opts.find((x) => x[0] === k); const f = o && o[2].find((p) => p[0] === v); return f ? f[1] : v; };
  const add = (k, v) => { if (!filters.some((f) => f.k === k && f.v === v)) setFilters([...filters, { k, v }]); setOpen(false); };
  return (
    <div className="frow">
      <div className="popwrap" ref={ref}>
        <button className="btn" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(!open)}><Plus size={14} />Filter</button>
        {open && (
          <div className="menu fmenu" role="menu">
            {opts.map(([k, l, vals]) => (
              <div key={k}><div className="menu-h">{l}</div>
                {vals.map(([v, vl]) => <button key={v} role="menuitem" className="menu-i" onClick={() => add(k, v)}>{vl}</button>)}</div>
            ))}
          </div>
        )}
      </div>
      <div className="grow row gap wrap">{filters.map((f) => <span key={f.k + f.v} className="fchip">{labelOf(f.k, f.v)}<button aria-label={"Remove filter " + labelOf(f.k, f.v)} onClick={() => setFilters(filters.filter((x) => x !== f))}><X size={12} /></button></span>)}</div>
      <button className="btn tert" onClick={onHide}><ChevronUp size={14} />Hide</button>
    </div>
  );
}
function ColumnsConfig({ defs, cols, setCols }) {
  const [open, setOpen] = useState(false);
  const ref = usePop(open, () => setOpen(false));
  const shown = defs.filter(([k]) => cols[k]).length;
  return (
    <div className="popwrap" ref={ref}>
      <button className={"tgl" + (open ? " on" : "")} aria-label="Table configuration" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(!open)}><Settings size={16} /></button>
      {open && (
        <div className="pop settings" role="dialog" aria-label="Table configuration">
          <div className="cfg-h"><span className="b">Columns</span><span className="muted">{shown} of {defs.length} shown</span></div>
          <div className="cfg-b">{defs.map(([k, l]) => <label key={k} className="crowc"><input type="checkbox" checked={cols[k]} disabled={cols[k] && shown === 1} onChange={(e) => setCols({ ...cols, [k]: e.target.checked })} />{l}</label>)}</div>
        </div>
      )}
    </div>
  );
}
const PLAIN = {
  payer: (r) => r.payer, group: (r) => r.payerGroup, ptype: (r) => r.planType, plan: (r) => r.plan, svc: (r) => r.svc || "", cpt: (r) => r.cpt, method: (r) => METHOD[r.method] || r.method,
  fs: (r) => (r.base != null ? fmt(r.base) : r.basis || "n/a"), rate: (r) => (r.flat != null ? fmt(r.flat) : r.discount != null ? r.discount + "%" : "n/a"),
  exp: (r, c, on) => { const a = calcUnit(r, c, TODAY, on, false).amount; return a == null ? "n/a" : fmt(a) + " " + unitSuffix(r); },
  fac: (r) => r.facility, state: (r) => r.state, units: (r) => r.units, appt: (r) => r.apptType, year: (r) => (r.year ? "Year " + r.year : "n/a"), start: (r) => fmtDate(r.start) || "n/a", end: (r) => fmtDate(r.end) || "n/a",
};
function downloadCsv(name, header, lines) {
  const esc = (v) => '"' + String(v).replace(/"/g, '""') + '"';
  const blob = new Blob([[header, ...lines].map((l) => l.map(esc).join(",")).join("\n")], { type: "text/csv" });
  const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 2000);
}

/* Modal (Design System 3.0, node 102:10036): header with title, optional subheading and close; content slot;
   Action Footer with a miscellaneous slot on the left and Tertiary / Secondary / Primary M buttons on the right. */
function DSModal({ title, subheading, onClose, width = 480, misc, tertiary, secondary, primary, children, labelId = "dsm-t" }) {
  useEffect(() => { if (!onClose) return; const k = (e) => { if (e.key === "Escape") onClose(); }; document.addEventListener("keydown", k); return () => document.removeEventListener("keydown", k); }, [onClose]);
  const B = (b, cls) => b && <button className={"dsm-btn " + cls} disabled={b.disabled} onClick={b.onClick}>{b.label}</button>;
  return (
    <div className="modal" role="dialog" aria-modal="true" aria-labelledby={labelId} onMouseDown={(e) => { if (onClose && e.target === e.currentTarget) onClose(); }}>
      <div className="dsm" style={{ width: `min(${width}px, 100%)` }}>
        <div className="dsm-h">
          <div className="dsm-ht"><div className="dsm-title" id={labelId}>{title}</div>{subheading && <div className="dsm-sub">{subheading}</div>}</div>
          {onClose && <button className="dsm-x" aria-label="Close" onClick={onClose}><X size={18} /></button>}
        </div>
        <div className="dsm-slot">{children}</div>
        {(tertiary || secondary || primary || misc) && (
          <div className="dsm-f"><div className="dsm-misc">{misc}</div><div className="dsm-acts">{B(tertiary, "tert")}{B(secondary, "sec")}{B(primary, "pri")}</div></div>
        )}
      </div>
    </div>
  );
}

/* Reading new contracts: four batch steps in the modal. The step shown follows real reading progress
   but advances at most one step per PACE, so each step stays readable. */
const UP_STEPS = ["Reading contract document & metadata", "Identifying reimbursement formulas & terms", "Extracting CPT fee schedule rates & localities", "Mapping rate calculations & contract sections"];
function UploadLoading({ prog, settled, onDone, onCancel }) {
  const [shown, setShown] = useState(0);
  const tot = prog.reduce((s2, i) => s2 + Math.max(i.steps.length, 1), 0);
  const dn = prog.reduce((s2, i) => s2 + (i.status === "done" || i.status === "error" ? Math.max(i.steps.length, 1) : Math.min(i.stage, i.steps.length)), 0);
  const target = settled ? UP_STEPS.length : Math.min(UP_STEPS.length - 1, Math.floor((tot ? dn / tot : 0) * UP_STEPS.length));
  useEffect(() => {
    if (shown < target) { const t = setTimeout(() => setShown((x) => x + 1), PACE); return () => clearTimeout(t); }
    if (shown === UP_STEPS.length && settled) { const t = setTimeout(onDone, 700); return () => clearTimeout(t); }
  }, [shown, target, settled]); // eslint-disable-line
  const n = prog.length;
  return (
    <DSModal width={640} title={n ? `Reading ${n} contract file${n === 1 ? "" : "s"}` : "Preparing files"} onClose={onCancel} tertiary={{ label: "Cancel", onClick: onCancel }}>
      <div className="acml">
        <p className="acm-p">Parsing contract document, fee schedule rows, effective dates, and contract provisions…</p>
        <div className="acml-bar" role="progressbar" aria-valuemin={0} aria-valuemax={UP_STEPS.length} aria-valuenow={shown}><span style={{ width: (shown / UP_STEPS.length) * 100 + "%" }} /></div>
        <div className="acml-list">
          {UP_STEPS.map((t, i) => (
            <div key={t} className={"acml-row" + (i < shown ? " done" : i === shown ? " cur" : "")}>
              {i < shown ? <CheckCircle2 size={18} className="acml-ok" /> : i === shown ? <Loader2 size={18} className="spin acml-sp" /> : <Circle size={18} className="acml-wait" />}
              <span className="grow">{t}</span>{i < shown && <span className="acml-done">Done</span>}
            </div>
          ))}
        </div>
      </div>
    </DSModal>
  );
}

/* Add contracts, step 1: a modal over the Contracts table with New contract / Amendment modes.
   New contract: pick files or samples, then Continue opens the review flow with them.
   Amendment: pick a base contract and one file, Continue adds it to that contract as the next version. */
function AddContractModal({ contracts, onClose, onContinue, onAmend }) {
  const fileRef = useRef(null);
  const [mode, setMode] = useState("new");
  const [pick, setPick] = useState(null); // { files } | { samples: "batch" | "single" } | { amend: name }
  const [base, setBase] = useState(contracts[0] ? contracts[0].id : "");
  const [reason, setReason] = useState("");
  const amend = mode === "amend";
  const take = (list) => { const f = [...list]; if (!f.length) return; setPick(amend ? { files: f.slice(0, 1) } : { files: f }); };
  const names = !pick ? [] : pick.files ? pick.files.map((f) => f.name) : pick.samples === "single" ? [SAMPLES[0].name] : pick.samples ? SAMPLES.map((x) => x.name) : [pick.amend];
  const baseC = contracts.find((c) => c.id === base);
  const label = (c) => `${c.masterPayer}, ${c.number} (${ctDate(c.effectiveStart) || "n/a"} to ${ctDate(c.effectiveEnd) || "n/a"})`;
  const [load, setLoad] = useState(-1); // amendment reading step, -1 = not reading
  const AM_STEPS = ["Reading contract document & metadata", "Identifying reimbursement formulas & terms", "Extracting CPT fee schedule rates & localities", "Mapping rate calculations & contract provisions"];
  useEffect(() => {
    if (load < 0) return;
    const t = setTimeout(() => (load + 1 < AM_STEPS.length ? setLoad(load + 1) : onAmend(base, names[0], reason.trim(), !!(pick && pick.amend))), load + 1 < AM_STEPS.length ? PACE : PACE + 500);
    return () => clearTimeout(t);
  }, [load]); // eslint-disable-line
  const go = () => { if (!pick) return; if (amend) setLoad(0); else onContinue(pick.files ? { files: pick.files } : { samples: pick.samples }); };
  if (load >= 0) return (
    <DSModal width={640} title={"Reading " + names[0]} onClose={() => setLoad(-1)} tertiary={{ label: "Cancel", onClick: () => setLoad(-1) }}>
      <div className="acml">
        <p className="acm-p">Parsing the amendment, fee schedule rows, effective dates, and contract provisions against {baseC ? baseC.number : "the base contract"}.</p>
        <div className="acml-bar" role="progressbar" aria-valuemin={0} aria-valuemax={AM_STEPS.length} aria-valuenow={load}><span style={{ width: (load / AM_STEPS.length) * 100 + "%" }} /></div>
        <div className="acml-list">
          {AM_STEPS.map((t, i) => (
            <div key={t} className={"acml-row" + (i < load ? " done" : i === load ? " cur" : "")}>
              {i < load ? <CheckCircle2 size={18} className="acml-ok" /> : i === load ? <Loader2 size={18} className="spin acml-sp" /> : <Circle size={18} className="acml-wait" />}
              <span className="grow">{t}</span>{i < load && <span className="acml-done">Done</span>}
            </div>
          ))}
        </div>
      </div>
    </DSModal>
  );
  return (
    <DSModal width={640} title={amend ? "Upload contract amendment" : "Upload payer contract(s)"} onClose={onClose}
      tertiary={{ label: "Cancel", onClick: onClose }} primary={{ label: "Continue", onClick: go, disabled: !pick }}>
      <div className="acm">
        <div className="seg" role="tablist" aria-label="Upload type">
          {[["new", "New contract"], ["amend", "Amendment"]].map(([k, l]) => <button key={k} role="tab" aria-selected={mode === k} className={mode === k ? "on" : ""} onClick={() => { setMode(k); setPick(null); }}>{l}</button>)}
        </div>
        <p className="acm-p">{amend ? "Upload a single amendment PDF, CSV, or Excel file to update rates and effective dates on an existing contract." : "Drop one or multiple PDF, CSV, or Excel fee schedules to parse contracted CPT rates, effective dates, and contract provisions for review."}</p>
        {amend && (<>
          <label className="acm-f"><span className="b">Base contract</span>
            <select className="acm-sel" value={base} onChange={(e) => setBase(e.target.value)}>{contracts.map((c) => <option key={c.id} value={c.id}>{label(c) + ", v" + (c.version || 1)}</option>)}</select>
          </label>
          <label className="acm-f"><span className="b">Amendment reason</span>
            <input className="acm-sel" placeholder="For example: 2027 rate update and term extension" value={reason} onChange={(e) => setReason(e.target.value)} />
          </label>
        </>)}
        <div className="acm-drop" onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); take(e.dataTransfer.files); }}>
          <span className="acm-ic"><FileUp size={20} /></span>
          <div className="acm-dt">{amend ? "Drop amendment file here" : "Drop contract file(s) here"}</div>
          <div className="muted">{amend ? "Single file only (PDF, CSV, XLSX), updates the selected base contract" : "Upload a single contract or multiple contracts at once (PDF, CSV, XLSX)"}</div>
          <input ref={fileRef} type="file" multiple={!amend} accept=".pdf,.csv,.xlsx,.txt" hidden onChange={(e) => { take(e.target.files); e.target.value = ""; }} />
          <button className="btn acm-browse" onClick={() => fileRef.current.click()}><Plus size={16} />Browse files</button>
        </div>
        {names.length > 0 && (
          <div className="acm-files" aria-label="Selected files">
            {names.map((n) => <div key={n} className="acm-file"><FileText size={16} /><span className="grow ellip">{n}</span><button className="icon" aria-label={"Remove " + n} onClick={() => setPick(null)}><X size={14} /></button></div>)}
          </div>
        )}
        <div className="acm-links">
          {amend
            ? <button onClick={() => setPick({ amend: (baseC ? baseC.masterPayer.replace(/[^A-Za-z]+/g, "_") : "Contract") + "_Amendment_2026.pdf" })}><FileText size={16} />Load sample amendment</button>
            : <><button onClick={() => setPick({ samples: "batch" })}><FileText size={16} />Load sample batch (3 contracts)</button><button onClick={() => setPick({ samples: "single" })}><FileText size={16} />Load single contract</button></>}
        </div>
      </div>
    </DSModal>
  );
}

/* Bulk Actions Bar (Design System 3.0, node 5881:47006): count + Deselect, optional data actions, icon actions */
function BulkActionsBar({ count, onDeselect, data = [], icons = [], inline, label }) {
  if (!count) return null;
  return (
    <div className={"bab" + (inline ? " inline" : "")} role="region" aria-label={label || "Bulk actions"}>
      <div className="bab-sel"><span className="bab-n" aria-label={count + " selected"}>{count}</span><button className="bab-desel" onClick={onDeselect}>Deselect</button></div>
      {data.length > 0 && <><span className="bab-div" /><div className="bab-data">{data.map((d) => <button key={d.label} onClick={d.onClick}>{d.label}<ChevronDown size={16} /></button>)}</div></>}
      {icons.length > 0 && <><span className="bab-div" /><div className="bab-ic">{icons.map((d) => { const I = d.Icon; return <button key={d.label} aria-label={d.label} title={d.label} onClick={d.onClick}><I size={18} /></button>; })}</div></>}
    </div>
  );
}

/* Contracts table: one row per contract (Dec 17 review, Allison Dec 18) */
const CT_COLS = [["contract", "Contract"], ["ver", "Version"], ["payer", "Payer"], ["type", "Contract type"], ["loc", "Facility / Locality"], ["start", "Start"], ["end", "End"], ["rates", "Rates"], ["prov", "Provisions"], ["up", "Uploaded"]];
const CT_RIGHT = {};
const lobsOf = (c) => [...new Set((c.plans || []).map((p) => p.payerGroup).filter(Boolean))];
const locOf = (c) => {
  if (c.locality != null) return c.locality;
  const ps = c.plans || [];
  const fac = ps.some((p) => !p.facilities || /all/i.test(p.facilities)) ? "All facilities" : [...new Set(ps.flatMap((p) => p.facilities.split(/,\s*/)))].join(", ");
  const st = [...new Set(ps.flatMap((p) => (p.states || "").split(/,\s*/)).filter(Boolean))].join(", ");
  return ps.length ? fac + (st ? " (" + st + ")" : "") : "n/a";
};
const effOf = (c) => (c.effectiveStart ? fmtDate(c.effectiveStart) + (c.effectiveEnd ? " to " + fmtDate(c.effectiveEnd) : "") : "n/a");
const verOf = (c) => "v" + (c.version || 1);
const CT_PLAIN = { contract: (c) => c.number, ver: verOf, payer: (c) => c.masterPayer, type: (c) => lobsOf(c).join(", "), loc: locOf, start: (c) => ctDate(c.effectiveStart) || "n/a", end: (c) => ctDate(c.effectiveEnd) || "n/a", rates: (c) => (c.rows || []).length, prov: (c) => (c.terms || []).length, up: (c) => c.uploaded || "n/a" };
const ctDate = (s) => (s ? s.slice(5, 7) + "/" + s.slice(8, 10) + "/" + s.slice(2, 4) : "");
/* Spreadsheet Table Cell (Design System 3.0, node 5832:130315): String, Date and Locked types.
   Hover shows the type icon, click puts the cell in Focus, Enter or leaving the cell saves, Escape cancels. */
/* ---------- Inline editing, one pattern for every table ----------
   The cell keeps its size while editing: the shown value stays in place (hidden) and the editor sits on top of it.
   Types: text, code (uppercase), money ($, decimals), percent (%), number (whole), date, and SelCell for lists. */
const CELL_NUM = { money: "decimal", percent: "decimal", number: "numeric", decimal: "decimal" };
const cleanNum = (v) => String(v).replace(/[$,%\s]/g, "");
function defaultCheck(type, v) {
  if (type === "money") { const n = Number(cleanNum(v)); return !v.trim() ? "Enter an amount" : isNaN(n) ? "Enter an amount, like 42.50" : n < 0 ? "The amount can't be negative" : ""; }
  if (type === "percent") { const n = Number(cleanNum(v)); return !v.trim() || isNaN(n) ? "Enter a percent, like 82" : n <= 0 || n > 200 ? "Enter a percent between 1 and 200" : ""; }
  if (type === "number") return !/^\d+$/.test(cleanNum(v)) ? "Enter a whole number" : "";
  if (type === "decimal") { const n = Number(cleanNum(v)); return !v.trim() || isNaN(n) ? "Enter a number, like 0.45" : n < 0 ? "The value can't be negative" : ""; }
  return !v.trim() ? "Required" : "";
}
function SheetCell({ type = "string", value, display, onSave, check, children, miss, align, wrap, suggestions }) {
  const listId = useMemo(() => (suggestions ? "sc-" + Math.random().toString(36).slice(2) : undefined), [!!suggestions]);
  const [edit, setEdit] = useState(false);
  const [draft, setDraft] = useState("");
  const [err, setErr] = useState("");
  if (type === "locked") return <div className="ecell lock" title="Set by the system">{display}<Lock size={14} className="ecell-i" /></div>;
  const right = align ? align === "right" : !!CELL_NUM[type];
  const start = () => { setDraft(value == null ? "" : String(value)); setErr(""); setEdit(true); };
  const done = (save) => {
    if (!save) { setEdit(false); return; }
    let v = String(draft).trim();
    const e = check ? check(v) : defaultCheck(type, v);
    if (e) { setErr(e); return; }
    if (CELL_NUM[type]) v = cleanNum(v);
    if (type === "code") v = v.toUpperCase();
    setEdit(false); if (v !== String(value == null ? "" : value)) onSave(v);
  };
  const I = type === "date" ? Calendar : suggestions ? ChevronDown : Pencil;
  return (
    <span className={"ecw" + (edit ? " on" : "") + (err ? " err" : "")}>
      <button type="button" className={"ecell" + (miss ? " miss" : "") + (type === "date" ? " dt" : "") + (right ? " num" : "")} onClick={start} tabIndex={edit ? -1 : 0} aria-hidden={edit || undefined}>{display}{children}<I size={14} className="ecell-i" /></button>
      {edit && wrap && <textarea className="ecw-in wrap" autoFocus value={draft} aria-label="Edit value" aria-invalid={!!err} onFocus={(e) => e.target.select()} onChange={(e) => { setDraft(e.target.value.replace(/\n/g, " ")); setErr(""); }} onBlur={() => done(true)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); done(true); } if (e.key === "Escape") done(false); }} />}
      {edit && suggestions && <datalist id={listId}>{suggestions.map(([v, l]) => <option key={v} value={v} label={l}>{l}</option>)}</datalist>}
      {edit && !wrap && <input className={"ecw-in" + (right ? " r" : "")} autoFocus list={listId} autoComplete="off" type={type === "date" ? "date" : "text"} inputMode={CELL_NUM[type]} value={draft} aria-label="Edit value" aria-invalid={!!err}
        onFocus={(e) => { if (type !== "date") e.target.select(); }}
        onChange={(e) => { setDraft(e.target.value); setErr(""); }} onBlur={() => done(true)}
        onKeyDown={(e) => { if (e.key === "Enter") done(true); if (e.key === "Escape") done(false); }} />}
      {edit && err && <><AlertCircle size={14} className="ecw-erri" aria-hidden="true" /><span className="ecell-err" role="alert">{err}</span></>}
    </span>
  );
}
const CT_EDIT = { payer: 1, loc: 1, start: 1, end: 1 };
const CT_CELLS = {
  contract: (c) => <span className="b nowrap ctnum">{c.number}</span>,
  ver: (c) => {
    const am = c.amendments || [];
    const when = (d) => (/^\d{4}-\d{2}-\d{2}$/.test(d || "") ? fmtDate(d) : d || "");
    const tip = [`v1  Original agreement${c.original || (!am.length && c.uploaded) ? ", " + (c.original || c.uploaded) : ""}`, ...am.map((a) => `v${a.version}  ${a.reason || "Amendment uploaded"}${a.on ? ", " + when(a.on) : ""}`)].join("\n");
    return <span className="ctver"><span className="vtip" tabIndex={0} data-tip={tip} aria-label={"Version history: " + tip.replace(/\n/g, ". ")}><Chip>{verOf(c)}</Chip></span></span>;
  },
  payer: (c, ed) => <SheetCell wrap value={c.masterPayer} onSave={(v) => ed({ masterPayer: v }, "Payer")} display={<span className="ctwrap">{c.masterPayer}</span>} />,
  type: (c) => <span className="row gap wrap ctype">{lobsOf(c).map((g) => <Chip key={g} tone={toneOf(g)}>{g}</Chip>)}</span>,
  loc: (c, ed) => <SheetCell wrap value={locOf(c)} onSave={(v) => ed({ locality: v }, "Facility / Locality")} display={<span className="ctwrap">{locOf(c)}</span>} />,
  start: (c, ed) => <SheetCell type="date" value={c.effectiveStart} onSave={(v) => ed({ effectiveStart: v }, "Start date")} check={(v) => (!v ? "Required" : c.effectiveEnd && v > c.effectiveEnd ? "Start must be on or before the end date" : "")} display={<span className="nowrap">{ctDate(c.effectiveStart) || "n/a"}</span>} />,
  end: (c, ed) => <SheetCell type="date" value={c.effectiveEnd} onSave={(v) => ed({ effectiveEnd: v }, "End date")} check={(v) => (!v ? "Required" : c.effectiveStart && v < c.effectiveStart ? "End must be on or after the start date" : "")} display={<span className="nowrap">{ctDate(c.effectiveEnd) || "n/a"}</span>} />,
  rates: (c) => <SheetCell type="locked" display={CT_PLAIN.rates(c)} />, prov: (c) => <SheetCell type="locked" display={CT_PLAIN.prov(c)} />, up: (c) => <SheetCell type="locked" display={CT_PLAIN.up(c)} />,
};

/* Contract detail, shown when a Contracts row is expanded: a short summary line, then the rates and the provisions. */
/* ---------- Exports (spec: "Ability to export rates by contract", "View/edit and export any provision"; meeting: "export or
   download any contract"). Excel files via SheetJS; one sheet per table so they open cleanly. ---------- */
const xlAuto = (ws, aoa) => { ws["!cols"] = (aoa[0] || []).map((_, i) => ({ wch: Math.min(60, Math.max(10, ...aoa.map((r) => String(r[i] == null ? "" : r[i]).length + 2))) })); return ws; };
const xlSheet = (aoa) => xlAuto(XLSX.utils.aoa_to_sheet(aoa), aoa);
/* Charge master (billable rate per CPT) for Ridgeline PT. Illustrative prices, the same ones used as billed charges on claims. */
const CHARGE_MASTER = { "97010": 25, "97032": 45, "97035": 40, "97110": 85, "97112": 90, "97116": 80, "97140": 110, "97161": 210, "97162": 230, "97163": 250, "97164": 140, "97530": 95, "97545": 300, "97546": 120, "97750": 400 };
const billableOf = (cpt) => (CHARGE_MASTER[cpt] != null ? CHARGE_MASTER[cpt] : null);
const rateRate = (r) => (r.method === "per_visit" ? r.flat : r.base != null ? r.base : r.flat);
function ratesAoa(list, ruleOn, withContract) {
  const head = [...(withContract ? ["Contract", "Payer", "Version"] : []), "CPT", "Description", "Plan", "Line of business", "Method", "Locality", "Billable rate (charge master)", "Discount %", "Rate", "Expected allowed", "Unit", "Effective start", "Effective end"];
  const rows = list.flatMap((c) => (c.rows || []).map((r) => { const a = calcUnit(r, c, TODAY, ruleOn || {}, false).amount; return [...(withContract ? [c.number, c.masterPayer, verOf(c)] : []), r.cpt, r.svc || "", r.plan || "", r.payerGroup || "", METHOD[r.method] || r.method, r.state || "", billableOf(r.cpt) != null ? billableOf(r.cpt) : "", r.method === "percent_of_fee_schedule" && r.discount != null ? r.discount : "", rateRate(r) != null ? rateRate(r) : "", a != null ? a : "", r.method === "per_visit" ? "per visit" : "per unit", c.effectiveStart || "", c.effectiveEnd || ""]; }));
  return [head, ...rows];
}
function provisionsAoa(list) {
  const head = ["Contract", "Payer", "Version", "Section", "Provision", "Type", "If", "Then", "Effective start", "Effective end"];
  return [head, ...list.flatMap((c) => (c.terms || []).map((t) => [c.number, c.masterPayer, verOf(c), t.section ? "Section " + t.section : "", provName(t, c), t.category, sentence(t.when || ""), sentence(t.then || t.summary), t.start || c.effectiveStart || "", t.end || c.effectiveEnd || ""]))];
}
function contractSummaryAoa(c) {
  const am = c.amendments || [];
  return [["Contract", c.number], ["Payer", c.masterPayer], ["Provider", c.provider || "Ridgeline Physical Therapy Group"], ["Contract type", [...new Set((c.plans || []).map((p) => p.payerGroup))].join(", ")], ["Facility / locality", c.facilityLabel || [...new Set((c.rows || []).map((r) => r.state).filter(Boolean))].join(", ")], ["Effective start", c.effectiveStart || ""], ["Effective end", c.effectiveEnd || ""], ["Version", verOf(c)], ["Source file", c.file || ""], ["Uploaded", c.uploaded || ""], [], ["Version history"], ["Version", "Change", "Date"], ["v1", "Original agreement", c.original || (!am.length ? c.uploaded || "" : "")], ...am.map((a) => ["v" + a.version, a.reason || "Amendment", a.on || ""])];
}
function downloadContractXlsx(c, ruleOn) {
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, xlSheet(contractSummaryAoa(c)), "Contract");
  XLSX.utils.book_append_sheet(wb, xlSheet(ratesAoa([c], ruleOn, false)), "Rates");
  XLSX.utils.book_append_sheet(wb, xlSheet(provisionsAoa([c])), "Provisions");
  XLSX.writeFile(wb, `${c.number}_${slug(c.masterPayer)}.xlsx`);
}
function downloadContractsXlsx(list, ruleOn) {
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, xlSheet([["Contract", "Payer", "Version", "Effective start", "Effective end", "Rates", "Provisions", "Source file"], ...list.map((c) => [c.number, c.masterPayer, verOf(c), c.effectiveStart || "", c.effectiveEnd || "", (c.rows || []).length, (c.terms || []).length, c.file || ""])]), "Contracts");
  XLSX.utils.book_append_sheet(wb, xlSheet(ratesAoa(list, ruleOn, true)), "Rates");
  XLSX.utils.book_append_sheet(wb, xlSheet(provisionsAoa(list)), "Provisions");
  XLSX.writeFile(wb, list.length === 1 ? `${list[0].number}_${slug(list[0].masterPayer)}.xlsx` : `contracts_${list.length}.xlsx`);
}
function downloadRatesXlsx(list, ruleOn) {
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, xlSheet(ratesAoa(list, ruleOn, true)), "Rates");
  XLSX.writeFile(wb, list.length === 1 ? `${list[0].number}_rates.xlsx` : `rates_${list.length}_contracts.xlsx`);
}
function downloadProvisionRowsXlsx(rows, name) {
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, xlSheet([["ID", "Priority", "Scope", "Contract", "State", "Status", "Name", "Calculation", "Summary"], ...rows.map((r) => [r.id, r.pri == null ? "" : r.pri, r.scope, r.contract || "", r.state, r.status, r.name, r.calcs.map((x) => x.label).join("; "), r.summary || ""])]), "Provisions");
  XLSX.writeFile(wb, name);
}

/* Data Table row action: icon buttons that appear at the end of the row on hover or focus, with an overflow menu */
function RowActions({ actions, more = [] }) {
  const [open, setOpen] = useState(false);
  const ref = usePop(open, () => setOpen(false));
  return (
    <span className={"rowact" + (open ? " on" : "")} ref={ref} onClick={(e) => e.stopPropagation()}>
      {actions.map((a) => { const I = a.Icon; return <button key={a.label} type="button" className="rowact-b" aria-label={a.label} title={a.label} onClick={a.onClick}><I size={16} /></button>; })}
      {more.length > 0 && <button type="button" className="rowact-b" aria-label="More actions" aria-haspopup="menu" aria-expanded={open} title="More actions" onClick={() => setOpen(!open)}><MoreHorizontal size={16} /></button>}
      {open && (
        <div className="rowact-menu" role="menu">
          {more.map((a) => { const I = a.Icon; return <button key={a.label} type="button" role="menuitem" onClick={() => { setOpen(false); a.onClick(); }}><I size={15} />{a.label}</button>; })}
        </div>
      )}
    </span>
  );
}
function exportRatesCsv(c, list, ruleOn) {
  const aoa = ratesAoa([{ ...c, rows: list }], ruleOn, true);
  downloadCsv(`${c.number}_rates_selected.csv`, aoa[0], aoa.slice(1));
}
/* Priority: only provisions that change the amount have a run order. Lower runs first; ties keep contract order. */
const isPricingTerm = (t) => t.category !== "Appeals" && t.category !== "State" && t.category !== "Authorization" && t.category !== "License" || /\bCQ\b|PTA|modifier/i.test(t.summary || "") && t.category === "License";
function pricingOrder(c) {
  const terms = (c.terms || []).map((t, i) => ({ t, i })).filter(({ t }) => isPricingTerm(t));
  return terms.sort((a, b) => (a.t.priority ?? a.i) - (b.t.priority ?? b.i) || a.i - b.i).map(({ t }) => t);
}
function exportProvisionsFile(c, terms, ext) {
  const aoa = provisionsAoa([{ ...c, terms }]);
  if (ext === "csv") { downloadCsv(`${c.number}_provisions_selected.csv`, aoa[0], aoa.slice(1)); return; }
  const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, xlSheet(aoa), "Provisions"); XLSX.writeFile(wb, terms.length === 1 ? `${c.number}_${slug(provName(terms[0], c))}.xlsx` : `${c.number}_provisions.xlsx`);
}
const copyText = (t, toast, what) => { try { navigator.clipboard.writeText(t); toast && toast(`Copied ${what}`); } catch (e) { toast && toast("Copy is not available here"); } };
/* Priority in the contract's provisions table: drag the row, or double-click the number to type a new position */
/* A select that looks like the other editable cells until it is clicked */
/* Dropdown cell that also takes typing (Design System 3.0 table cell, dropdown focus state 5832:130216).
   Tapping opens the list right away with the cursor in the field; typing filters it; a value that is not in the list can still be added. */
function ComboCell({ value, options, onSave, miss, placeholder = "Select option", check, display, allowNew = true, newLabel = (v) => `Add "${v}"` }) {
  const [open, setOpen] = useState(false), [q, setQ] = useState(""), [typed, setTyped] = useState(false), [hi, setHi] = useState(0), [err, setErr] = useState(""), [pos, setPos] = useState(null);
  const wrap = useRef(null), inp = useRef(null);
  const norm = (x) => String(x || "").trim().toUpperCase();
  /* the full list shows as soon as the field opens; it filters once the user types */
  const list = options.filter(([v, l]) => !typed || !q.trim() || (v + " " + l).toLowerCase().includes(q.trim().toLowerCase()));
  const exact = options.some(([v]) => norm(v) === norm(q));
  const canAdd = allowNew && typed && q.trim() && !exact && !(check && check(q.trim()));
  const items = [...list.map(([v, l]) => ({ v, l })), ...(canAdd ? [{ v: q.trim(), l: newLabel(q.trim().toUpperCase()), isNew: true }] : [])];
  const place = () => { const r = wrap.current && wrap.current.getBoundingClientRect(); if (r) setPos({ left: r.left, top: r.bottom + 4, width: Math.max(r.width, 260), up: r.bottom + 260 > window.innerHeight ? r.top - 4 : null }); };
  const start = () => { setQ(value || ""); setTyped(false); const ix = options.findIndex(([v]) => norm(v) === norm(value)); setHi(ix > 0 ? ix : 0); setErr(""); setOpen(true); place(); setTimeout(() => inp.current && inp.current.select(), 0); };
  const close = () => { setOpen(false); setErr(""); };
  const pick = (v) => { const e = check ? check(v) : ""; if (e) { setErr(e); return; } close(); if (norm(v) !== norm(value)) onSave(String(v).trim().toUpperCase()); };
  useEffect(() => {
    if (!open) return undefined;
    const onDoc = (e) => { if (wrap.current && !wrap.current.contains(e.target) && !(e.target.closest && e.target.closest(".cb-menu"))) close(); };
    const onScroll = (e) => { if (!(e.target.closest && e.target.closest(".cb-menu"))) place(); };
    document.addEventListener("mousedown", onDoc); window.addEventListener("scroll", onScroll, true); window.addEventListener("resize", place);
    return () => { document.removeEventListener("mousedown", onDoc); window.removeEventListener("scroll", onScroll, true); window.removeEventListener("resize", place); };
  }, [open]); // eslint-disable-line
  const key = (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setHi((h) => Math.min(items.length - 1, h + 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setHi((h) => Math.max(0, h - 1)); }
    else if (e.key === "Enter") { e.preventDefault(); const it = items[hi]; if (it) pick(it.v); else if (q.trim() && allowNew) pick(q); }
    else if (e.key === "Escape") { e.preventDefault(); close(); }
    else if (e.key === "Tab") close();
  };
  const listId = useMemo(() => "cb-" + Math.random().toString(36).slice(2), []);
  return (
    <span ref={wrap} className={"ecw" + (open ? " on" : "") + (err ? " err" : "")}>
      <button type="button" className={"ecell sel" + (miss ? " miss" : "")} onClick={start} tabIndex={open ? -1 : 0} aria-hidden={open || undefined} aria-haspopup="listbox">{value ? display || <span>{value}</span> : <span className="muted">{placeholder}</span>}<ChevronDown size={14} className="ecell-i" /></button>
      {open && <>
        <input ref={inp} className="ecw-in sel" role="combobox" aria-expanded="true" aria-controls={listId} aria-autocomplete="list" aria-activedescendant={items[hi] ? listId + "-" + hi : undefined}
          placeholder={placeholder} value={q} autoComplete="off" onChange={(e) => { setQ(e.target.value); setTyped(true); setHi(0); setErr(""); }} onKeyDown={key} aria-label="Type or pick a code" />
        <ChevronDown size={14} className="ecw-chev up" aria-hidden="true" />
        {err && <span className="ecell-err" role="alert">{err}</span>}
        {pos && <div className="cb-menu" id={listId} role="listbox" ref={(el) => { if (el && !typed) { const c = el.querySelector(".cb-opt.cur"); if (c && el.dataset.s !== "1") { el.dataset.s = "1"; c.scrollIntoView({ block: "nearest" }); } } }} style={{ position: "fixed", left: pos.left, width: pos.width, ...(pos.up != null ? { bottom: window.innerHeight - pos.up } : { top: pos.top }) }}>
          {items.map((it, i) => (
            <div key={it.v + (it.isNew ? "+" : "")} id={listId + "-" + i} role="option" aria-selected={i === hi} className={"cb-opt" + (i === hi ? " hi" : "") + (norm(it.v) === norm(value) ? " cur" : "") + (it.isNew ? " add" : "")}
              onMouseEnter={() => setHi(i)} onMouseDown={(e) => { e.preventDefault(); pick(it.v); }}>
              {it.isNew ? <><Plus size={14} />{it.l}</> : <><span className="mono b">{it.v}</span><span className="cb-l">{String(it.l) === String(it.v) ? "" : String(it.l).replace(it.v + " · ", "")}</span>{norm(it.v) === norm(value) && <Check size={14} className="cb-ck" />}</>}
            </div>
          ))}
          {!items.length && <div className="cb-empty">No matching codes</div>}
        </div>}
      </>}
    </span>
  );
}
function SelCell({ value, options, label = (x) => x, onSave, miss, placeholder = "Select", render }) {
  const [edit, setEdit] = useState(false);
  return (
    <span className={"ecw" + (edit ? " on" : "")}>
      <button type="button" className={"ecell sel" + (miss ? " miss" : "")} aria-invalid={miss || undefined} title={value ? label(value) : placeholder} onClick={() => setEdit(true)} tabIndex={edit ? -1 : 0} aria-hidden={edit || undefined}>{value && render ? render(value) : <span>{value ? label(value) : placeholder}</span>}<ChevronDown size={14} className="ecell-i" /></button>
      {edit && <ChevronDown size={14} className="ecw-chev" aria-hidden="true" />}
      {edit && <select className="ecw-in sel" autoFocus value={value || ""} aria-label="Edit value" onChange={(e) => { setEdit(false); if (e.target.value && e.target.value !== value) onSave(e.target.value); }} onBlur={() => setEdit(false)} onKeyDown={(e) => { if (e.key === "Escape") setEdit(false); }}>{!value && <option value="">{placeholder}</option>}{options.map((o) => <option key={o} value={o}>{label(o)}</option>)}</select>}
    </span>
  );
}
function PriCell({ pos, max, onSet }) {
  const [edit, setEdit] = useState(false), [v, setV] = useState(String(pos));
  const commit = () => { setEdit(false); const n = parseInt(v, 10); if (!isNaN(n)) onSet(Math.max(0, Math.min(max, n))); };
  return (
    <span className={"ecw pri" + (edit ? " on" : "")}>
      <span className="rl-pri drag" title="Drag the row, or double-click to type a priority" tabIndex={edit ? -1 : 0} onDoubleClick={() => { setV(String(pos)); setEdit(true); }} onKeyDown={(e) => { if (e.key === "Enter") { setV(String(pos)); setEdit(true); } }}><GripVertical size={12} />{pos}</span>
      {edit && <input className="ecw-in r" autoFocus inputMode="numeric" aria-label="Priority" value={v} onFocus={(e) => e.target.select()} onChange={(e) => setV(e.target.value.replace(/[^\d]/g, ""))} onBlur={commit} onKeyDown={(e) => { if (e.key === "Enter") commit(); if (e.key === "Escape") { setEdit(false); setV(String(pos)); } }} onClick={(e) => e.stopPropagation()} draggable={false} onDragStart={(e) => { e.preventDefault(); e.stopPropagation(); }} />}
    </span>
  );
}
function ContractDetail({ c, ruleOn, openDoc, toast, rsel = {}, setRsel, psel = {}, setPsel, onOpenProvisions, onReorder, onEditRate }) {
  const setRate = (r, patch, what) => onEditRate && onEditRate(c.id, r.id, patch, `${what} on ${r.cpt === "All PT codes" ? "the visit rate" : r.cpt} (${r.plan})`);
  const [dragId, setDragId] = useState(null), [overId, setOverId] = useState(null);
  const am = c.amendments || [];
  const versions = [{ v: 1, change: "Original agreement", on: c.original || (!am.length ? c.uploaded : ""), file: c.file, orig: true }, ...am.map((a) => ({ v: a.version, change: a.reason || "Amendment", on: a.on, file: a.file }))].reverse();
  const lines = (c.rows || []).map((r) => ({ r, amt: calcUnit(r, c, TODAY, ruleOn || {}, false).amount }));
  return (
    <div className="ctdet-b">
      <div className="ctdet-h">Rates</div>
      <div className="ctdet-t">
        <table className="gtbl ctnest ratet">
          <thead><tr><th className="sel"><input type="checkbox" aria-label="Select all rates" checked={lines.length > 0 && lines.every(({ r }) => rsel[r.id])} ref={(el) => { if (el) { const n = lines.filter(({ r }) => rsel[r.id]).length; el.indeterminate = n > 0 && n < lines.length; } }} onChange={(e) => setRsel(e.target.checked ? Object.fromEntries(lines.map(({ r }) => [r.id, true])) : {})} /></th><th>Procedure</th><th>Description</th><th>Plan</th><th>LOB</th><th>Method</th><th>Locality</th><th className="r" title="Billable rate from the charge master, per unit">Billable</th><th className="r">Disc. %</th><th className="r">Rate</th><th className="r">Expected allowed</th></tr></thead>
          <tbody>
            {lines.map(({ r, amt }) => (
              <tr key={r.id} className={rsel[r.id] ? "on" : ""}>
                <td className="sel"><input type="checkbox" aria-label={"Select rate " + r.cpt + " " + (r.plan || "")} checked={!!rsel[r.id]} onChange={(e) => setRsel({ ...rsel, [r.id]: e.target.checked })} /></td>
                <td className="ec rt-ed2" onClick={(e) => e.stopPropagation()}><SheetCell type="code" value={r.cpt} check={(v) => (/^(\d{5}|[A-Z]\d{4}|All PT codes)$/i.test(v.trim()) ? "" : "Enter a 5-character code, like 97110")} onSave={(v) => setRate(r, { cpt: v.trim().toUpperCase() === "ALL PT CODES" ? "All PT codes" : v.trim().toUpperCase(), svc: CPT[v.trim()] || r.svc }, "Procedure")} display={<span className="mono b">{r.cpt === "All PT codes" ? "All PT" : r.cpt}</span>} /></td>
                <td className="ctd-desc ec rt-ed2" onClick={(e) => e.stopPropagation()}><SheetCell value={r.svc || ""} onSave={(v) => setRate(r, { svc: v.trim() }, "Description")} display={r.svc ? <span className="ctd-tx" title={r.svc}>{r.svc}</span> : <span className="muted">n/a</span>} /></td>
                <td className="ec rt-ed2" onClick={(e) => e.stopPropagation()}><SelCell value={r.plan} options={[...new Set([...(c.plans || []).map((p) => p.plan), r.plan].filter(Boolean))]} onSave={(v) => { const p = (c.plans || []).find((x) => x.plan === v); setRate(r, { plan: v, payerGroup: p ? p.payerGroup : r.payerGroup }, "Plan"); }} /></td>
                <td className="ec rt-ed2" onClick={(e) => e.stopPropagation()}><SelCell value={r.payerGroup} options={["Commercial", "Medicare", "Medicaid", "Workers' Comp", "Auto"]} onSave={(v) => setRate(r, { payerGroup: v }, "Line of business")} /></td>
                <td className="ec rt-ed2" onClick={(e) => e.stopPropagation()}><SelCell value={r.method} options={Object.keys(METHOD)} label={(k) => METHOD[k]} onSave={(v) => setRate(r, { method: v, ...(v === "per_visit" && r.flat == null ? { flat: r.base } : {}), ...(v !== "per_visit" && r.base == null ? { base: r.flat } : {}), ...(v === "percent_of_fee_schedule" && r.discount == null ? { discount: 100 } : {}) }, "Method")} /></td>
                <td className="ec rt-ed2" onClick={(e) => e.stopPropagation()}><SheetCell value={r.state || ""} onSave={(v) => setRate(r, { state: v.trim().toUpperCase() }, "Locality")} display={r.state ? <span title={r.state}>{r.state}</span> : <span className="muted">n/a</span>} /></td>
                <td className="r mono" title="From the charge master, not the contract. Edit it in Charge Master.">{billableOf(r.cpt) != null ? fmt(billableOf(r.cpt)) : <span className="muted">{r.cpt === "All PT codes" ? "Varies" : "n/a"}</span>}</td>
                <td className="r ec rt-ed" onClick={(e) => e.stopPropagation()}>{r.method === "percent_of_fee_schedule" ? <SheetCell type="percent" value={r.discount != null ? String(r.discount) : ""} onSave={(v) => setRate(r, { discount: Number(v) }, "Discount")} display={r.discount != null ? r.discount + "%" : <span className="muted">n/a</span>} /> : <span className="muted" title="Only percent-of-fee-schedule rates have a discount">n/a</span>}</td>
                <td className="r mono ec rt-ed" onClick={(e) => e.stopPropagation()}>{(() => { const cur0 = r.method === "per_visit" ? r.flat : r.base != null ? r.base : r.flat; const key = r.method === "per_visit" || (r.base == null && r.flat != null) ? "flat" : "base";
                  return <SheetCell type="money" value={cur0 != null ? Number(cur0).toFixed(2) : ""}
                    onSave={(v) => { const n = r2(Number(v)); setRate(r, { [key]: n }, "Rate"); }}
                    display={cur0 != null ? fmt(cur0) : <span className="muted">Fee schedule</span>} />; })()}</td>
                <td className="r mono rowact-td">{amt != null ? <span title={r.method === "per_visit" ? "Per visit" : "Per unit"}>{fmt(amt)}{r.method === "per_visit" && <span className="muted small"> /visit</span>}</span> : "–"}
                  <RowActions actions={[{ label: "Export rate (Excel)", Icon: FileDown, onClick: () => { downloadRatesXlsx([{ ...c, rows: [r] }], ruleOn); toast && toast(`Exported rate ${r.cpt}, ${r.plan}`); } }]}
                    more={[
                      { label: "Copy row", Icon: Copy, onClick: () => copyText([r.cpt, r.svc, r.plan, r.payerGroup, METHOD[r.method] || r.method, r.state, r.discount != null ? r.discount + "%" : "", rateRate(r) != null ? fmt(rateRate(r)) : "", amt != null ? fmt(amt) : ""].join("\t"), toast, "rate " + r.cpt) },
                      ...(c.file ? [{ label: "Open contract PDF", Icon: FileText, onClick: () => openDoc && openDoc(c.id, null) }] : []),
                    ]} />
                </td>
              </tr>
            ))}
            {!lines.length && <tr><td colSpan={11} className="empty">No rates on this contract.</td></tr>}
          </tbody>
        </table>
      </div>
      <div className="ctdet-h">Provisions</div>
      <div className="ctdet-t">
        <table className="gtbl ctnest rlt ctprov">
          <thead><tr><th className="sel"><input type="checkbox" aria-label="Select all provisions" checked={(c.terms || []).length > 0 && (c.terms || []).every((t) => psel[t.id])} ref={(el) => { if (el) { const n = (c.terms || []).filter((t) => psel[t.id]).length; el.indeterminate = n > 0 && n < (c.terms || []).length; } }} onChange={(e) => setPsel && setPsel(e.target.checked ? Object.fromEntries((c.terms || []).map((t) => [t.id, true])) : {})} /></th><th title="Drag to change the run order">Priority</th><th>ID</th><th>Name</th><th>Calculation</th><th>Status</th><th>Effective</th></tr></thead>
          <tbody>
            {(() => {
              const order = pricingOrder(c), rest = (c.terms || []).filter((t) => !order.includes(t));
              const row = (t, pos) => {
                const ch = provCalc(t, c)[0] || { icon: FileText, label: t.category }; const CI = ch.icon;
                const off = t.ruleKey && !SCENARIO_OF[c.id] && ruleOn && !ruleOn[c.id + ":" + t.ruleKey];
                const drag = pos != null;
                return (
                  <tr key={t.id} className={(psel[t.id] ? "on" : "") + (dragId === t.id ? " dragging" : "") + (overId === t.id ? " dropto" : "")} draggable={drag}
                    onDragStart={drag ? (e) => { setDragId(t.id); e.dataTransfer.effectAllowed = "move"; try { e.dataTransfer.setData("text/plain", t.id); } catch (x) {} } : undefined}
                    onDragOver={drag ? (e) => { if (dragId && dragId !== t.id) { e.preventDefault(); setOverId(t.id); } } : undefined}
                    onDragLeave={drag ? () => setOverId(null) : undefined}
                    onDrop={drag ? (e) => { e.preventDefault(); const ids = order.map((x) => x.id).filter((x) => x !== dragId); ids.splice(ids.indexOf(t.id) + (order.findIndex((x) => x.id === dragId) < order.findIndex((x) => x.id === t.id) ? 1 : 0), 0, dragId); onReorder && onReorder(c.id, ids); setDragId(null); setOverId(null); } : undefined}
                    onDragEnd={() => { setDragId(null); setOverId(null); }}>
                    <td className="sel"><input type="checkbox" aria-label={"Select provision " + provName(t, c)} checked={!!psel[t.id]} onChange={(e) => setPsel && setPsel({ ...psel, [t.id]: e.target.checked })} /></td>
                    <td>{drag ? <PriCell pos={pos} max={order.length - 1} onSet={(n) => { const ids = order.map((x) => x.id).filter((x) => x !== t.id); ids.splice(Math.max(0, Math.min(n, ids.length)), 0, t.id); if (n !== pos) onReorder && onReorder(c.id, ids); }} /> : <span className="muted small" title="Does not change the amount, so it has no run order">-</span>}</td>
                    <td className="nowrap">{prvIdOf(t)}</td>
                    <td className="ctdet-wrap">{provName(t, c)}</td>
                    <td><span className="rl-chip calc"><CI size={14} /><span className="ellip">{ch.label}</span></span></td>
                    <td><span className={"rl-chip" + (off ? " off" : " ok")}>{off ? <Pause size={12} /> : <Play size={12} />}{off ? "Inactive" : "Active"}</span></td>
                    <td className="nowrap rowact-td">{t.start || t.end ? <span className="b">{ctDate(t.start || c.effectiveStart)} to {ctDate(t.end || c.effectiveEnd)}</span> : <span className="muted">Contract dates</span>}
                      <RowActions actions={[{ label: "Export provision (Excel)", Icon: FileDown, onClick: () => { exportProvisionsFile(c, [t]); toast && toast(`Exported ${provName(t, c)}`); } }]}
                        more={[
                          ...(drag && pos > 0 ? [{ label: "Move up", Icon: ArrowUp, onClick: () => { const ids = order.map((x) => x.id); const k = ids.indexOf(t.id); [ids[k - 1], ids[k]] = [ids[k], ids[k - 1]]; onReorder && onReorder(c.id, ids); } }] : []),
                          ...(drag && pos < order.length - 1 ? [{ label: "Move down", Icon: ArrowDown, onClick: () => { const ids = order.map((x) => x.id); const k = ids.indexOf(t.id); [ids[k + 1], ids[k]] = [ids[k], ids[k + 1]]; onReorder && onReorder(c.id, ids); } }] : []),
                          { label: "Open in Automations", Icon: ExternalLink, onClick: () => onOpenProvisions && onOpenProvisions() },
                          { label: "Copy provision", Icon: Copy, onClick: () => copyText(`${provName(t, c)}: ${t.summary}`, toast, "provision") },
                          ...(c.file ? [{ label: "Open contract PDF", Icon: FileText, onClick: () => openDoc && openDoc(c.id, null) }] : []),
                        ]} />
                    </td>
                  </tr>
                );
              };
              return [...order.map((t, k) => row(t, k)), ...rest.map((t) => row(t, null))];
            })()}
            {!(c.terms || []).length && <tr><td colSpan={7} className="empty">No provisions on this contract.</td></tr>}
          </tbody>
        </table>
      </div>
      <div className="ctdet-h">Version history</div>
      {(
        <div className="ctdet-t">
          <table className="gtbl ctnest">
            <thead><tr><th>Version</th><th>Change</th><th>Date</th></tr></thead>
            <tbody>
              {versions.map((x, i) => (
                <tr key={x.v}>
                  <td className="nowrap"><span className="b">v{x.v}</span>{i === 0 && <> <Chip tone="teal">Current</Chip></>}</td>
                  <td className="ctdet-wrap">{x.change}</td>
                  <td className="nowrap rowact-td">{/^\d{4}-\d{2}-\d{2}$/.test(x.on || "") ? ctDate(x.on) : x.on || "n/a"}
                    <RowActions actions={[{ label: x.file ? "Open " + x.file : "No file for this version", Icon: FileText, onClick: () => (x.orig && c.file ? openDoc && openDoc(c.id, null) : toast && toast(x.file ? `${x.file} is not part of this demo` : "No file for this version")) }]}
                      more={[{ label: "Copy change note", Icon: Copy, onClick: () => copyText(`v${x.v}: ${x.change} (${x.on || ""})`, toast, "the change note") }]} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function ContractsPage({ pendingReview = [], onResume, onReorder, onOpenProvisions, onEdit, contracts, ruleOn, setRuleOn, createdTerms, setCreatedTerms, onUpload, drawerRow, setDrawerRow, openDoc, toast, claims, ruleLog, setRuleLog }) {
  const [q, setQ] = useState("");
  const [pop, setPop] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState([]);
  const [cols, setCols] = useState(() => Object.fromEntries(CT_COLS.map(([k]) => [k, true])));
  const [open, setOpen] = useState({});
  const [rateSel, setRateSel] = useState({ cid: null, ids: {} });
  const [provSel, setProvSel] = useState({ cid: null, ids: {} }); /* rate selection inside an expanded contract; one bulk bar for any selection */
  const [view, setView] = useState("all");
  const [selected, setSelected] = useState({});
  const [draft, setDraft] = useState(null);
  const [showHist, setShowHist] = useState(false);
  const [pv, setPv] = useState("root");
  const close = () => setPop(null);
  const sRef = usePop(pop === "settings", close);

  const cmap = Object.fromEntries(contracts.map((c) => [c.id, c]));
  const sorted = [...contracts].sort((a, b) => a.masterPayer.localeCompare(b.masterPayer));

  /* settings: every contract rule lives behind the table's gear */
  const tf = (cat) => contracts.flatMap((c) => c.terms.filter((t) => t.category === cat && !t.ruleKey));
  const DEFS = [
    { k: "escalator", label: "Apply annual escalators to expected allowed", sub: "Raises contracted rates on the dates written in each contract", has: contracts.some((c) => c.escalatorPct), get: contracts.some((c) => c.escalatorPct) && contracts.filter((c) => c.escalatorPct).every((c) => !!ruleOn[c.id + ":escalator"]) },
    { k: "pta", label: "Pay PTA (CQ) services at the contract percentage", sub: "Changes expected allowed on lines delivered by a PTA", has: contracts.some((c) => c.ptaPct != null), get: contracts.some((c) => c.ptaPct != null) && contracts.filter((c) => c.ptaPct != null).every((c) => !!ruleOn[c.id + ":pta"]) },
    { k: "state", label: "Hold claims that break a state or license rule", sub: "Feeds claim edits, such as the Massachusetts supervising PT rule", has: tf("State").length > 0, get: tf("State").length > 0 && tf("State").every((t) => !!createdTerms[t.id]) },
    { k: "auth", label: "Require authorization at visit limits", sub: "Feeds scheduling and authorization", has: tf("Authorization").length > 0, get: tf("Authorization").length > 0 && tf("Authorization").every((t) => !!createdTerms[t.id]) },
  ];
  const cur = Object.fromEntries(DEFS.map((d) => [d.k, d.get]));
  const dirty = draft && DEFS.some((d) => d.has && draft[d.k] !== cur[d.k]);
  const openSettings = () => { if (pop === "settings") return close(); setDraft(cur); setShowHist(false); setPv("columns"); setPop("settings"); };
  const rulesOn = DEFS.filter((d) => d.has && d.get).length, rulesTotal = DEFS.filter((d) => d.has).length;
  const saveSettings = () => {
    const changed = DEFS.filter((d) => d.has && draft[d.k] !== cur[d.k]);
    setRuleOn((p) => { const n = { ...p }; contracts.forEach((c) => { if (c.escalatorPct) n[c.id + ":escalator"] = draft.escalator; if (c.ptaPct != null) n[c.id + ":pta"] = draft.pta; }); return n; });
    setCreatedTerms((p) => { const n = { ...p }; tf("State").forEach((t) => { n[t.id] = draft.state; }); tf("Authorization").forEach((t) => { n[t.id] = draft.auth; }); return n; });
    setRuleLog((l) => [...changed.map((d) => ({ d: fmtDate(TODAY), t: d.label + ": " + (draft[d.k] ? "on" : "off") })), ...l]);
    toast("Table settings saved"); close();
  };

  /* filters and search, on contracts */
  const kinds = [...new Set(filters.map((f) => f.k))];
  const matchF = (k, v, c) => (k === "payer" ? c.masterPayer === v : lobsOf(c).includes(v));
  const CT_VIEWS = [["all", "All Contracts", null], ["commercial", "Commercial", "Commercial"], ["wc", "Workers' Comp", "Workers' Comp"]];
  const views = CT_VIEWS.map(([k, l, lob]) => ({ k, label: `${l} (${lob ? contracts.filter((c) => lobsOf(c).includes(lob)).length : contracts.length})` }));
  const viewLob = CT_VIEWS.find((v) => v[0] === view)[2];
  let rows = sorted.filter((c) => !viewLob || lobsOf(c).includes(viewLob)).filter((c) => kinds.every((k) => filters.filter((f) => f.k === k).some((f) => matchF(k, f.v, c))));
  if (q) rows = rows.filter((c) => [c.number, c.masterPayer, ...lobsOf(c), locOf(c), c.file || ""].join(" ").toLowerCase().includes(q.toLowerCase()));
  const vcols = CT_COLS.filter(([k]) => cols[k]);
  const cw = useColWidths(vcols.map(([k]) => k).join());
  const allRows = contracts.flatMap((c) => c.rows);
  const filterOpts = [
    ["payer", "Payer", [...new Set(contracts.map((c) => c.masterPayer))].map((v) => [v, v])],
    ["lob", "Line of business", [...new Set(contracts.flatMap(lobsOf))].map((v) => [v, v])],
  ];
  const drow = drawerRow ? allRows.find((r) => r.id === drawerRow) : null;
  const nSel = rows.filter((c) => selected[c.id]).length;
  const allOn = rows.length > 0 && nSel === rows.length;
  const toggleAll = () => setSelected(allOn ? {} : Object.fromEntries(rows.map((c) => [c.id, true])));
  const exportCsv = () => { const pick = rows.filter((c) => selected[c.id]); downloadCsv("contracts.csv", vcols.map(([, l]) => l), pick.map((c) => vcols.map(([k]) => CT_PLAIN[k](c)))); toast(`Exported ${pick.length} contract${pick.length === 1 ? "" : "s"} to contracts.csv`); };

  const config = (
    <div className="popwrap" ref={sRef}>
      <button className={"tgl" + (pop === "settings" ? " on" : "")} aria-label="Table configuration" aria-haspopup="dialog" aria-expanded={pop === "settings"} onClick={openSettings}><Settings size={16} /></button>
      {pop === "settings" && draft && (
        <div className="pop settings" role="dialog" aria-label="Table configuration">
          {pv === "root" && (
            <>
              <div className="cfg-m">
                <button className="mi" onClick={() => setPv("columns")}><span className="mi-t"><span>Columns</span><span className="mi-s">{vcols.length} of {CT_COLS.length} shown</span></span><ChevronRight size={20} /></button>
              </div>
            </>
          )}
          {pv === "columns" && (
            <>
              <div className="cfg-h"><span className="b">Columns</span></div>
              <div className="cfg-b">{CT_COLS.map(([k, l]) => <label key={k} className="crowc"><input type="checkbox" checked={cols[k]} disabled={cols[k] && vcols.length === 1} onChange={(e) => setCols({ ...cols, [k]: e.target.checked })} />{l}</label>)}</div>
            </>
          )}
          {pv === "rules" && (
            <>
              <div className="cfg-h"><button className="icon" aria-label="Back" onClick={() => setPv("root")}><ChevronLeft size={18} /></button><span className="b">Rules</span></div>
              <div className="cfg-b rules">
                {DEFS.map((d) => (
                  <div key={d.k} className={"prow2" + (d.has ? "" : " dis")}>
                    <div><div>{d.label}</div><div className="sub2">{d.has ? d.sub : "No matching terms on file yet"}</div></div>
                    <Switch on={!!draft[d.k]} disabled={!d.has} label={d.label} onChange={(v) => setDraft({ ...draft, [d.k]: v })} />
                  </div>
                ))}
              </div>
              {showHist && (
                <div className="hist">{ruleLog.length ? ruleLog.map((h, i) => <div key={i}><span className="muted">{h.d}</span><span>{h.t}</span></div>) : <span className="muted">No changes yet</span>}</div>
              )}
              <div className="pfoot"><button className="link" onClick={() => setShowHist(!showHist)}>{showHist ? "Hide history" : "View history"}</button>
                <button className="btn primary" disabled={!dirty} onClick={saveSettings}>Save</button></div>
            </>
          )}
        </div>
      )}
    </div>
  );

  return (
    <div className="page fillpage tp">
      <TableHeaderBar title="Contracts" views={views} view={view} onView={(k) => { setView(k); setSelected({}); }} filterOn={showFilters} onFilter={() => setShowFilters(!showFilters)} config={config}
        action={<div className="sbtn"><button className="sbtn-main" onClick={() => onUpload("pdf")}><Plus size={16} />Upload contract</button></div>}
 />
      {showFilters && <FilterRow opts={filterOpts} filters={filters} setFilters={setFilters} onHide={() => setShowFilters(false)} />}

      <div className="tblwrap fill">
        <table className={"gtbl ctbl" + (cw.sized ? " rsz" : "")} {...cw.tableProps}>
          {cw.cols}
          <thead><tr>
            <th className="ctx"><button className="gcol" aria-label={Object.keys(open).length ? "Collapse all contracts" : "Expand all contracts"} onClick={() => setOpen(Object.keys(open).length ? {} : Object.fromEntries(rows.map((c) => [c.id, true])))}>{Object.keys(open).length ? <ChevronUp size={18} /> : <ChevronDown size={18} />}</button></th>
            <th className="sel"><input type="checkbox" aria-label="Select all contracts" ref={(el) => { if (el) el.indeterminate = nSel > 0 && !allOn; }} checked={allOn} disabled={!rows.length} onChange={toggleAll} /></th>
            {vcols.map(([k, l], i) => <th key={k} className={CT_RIGHT[k] ? "r" : ""}>{l}{cw.handle(i + 2, l)}</th>)}
          </tr></thead>
          <tbody>
            {rows.map((c) => {
              const isOpen = !!open[c.id];
              const toggle = () => setOpen((o) => { const n = { ...o }; if (n[c.id]) delete n[c.id]; else n[c.id] = true; return n; });
              return (
                <React.Fragment key={c.id}>
                  <tr className={"ctrow" + (isOpen ? " open" : "")} onClick={toggle} aria-expanded={isOpen}>
                    <td className="ctx"><button className="gcol" aria-label={(isOpen ? "Collapse " : "Expand ") + c.number} aria-expanded={isOpen} onClick={(e) => { e.stopPropagation(); toggle(); }}>{isOpen ? <ChevronDown size={18} /> : <ChevronRight size={18} />}</button></td>
                    <td className="sel" onClick={(e) => e.stopPropagation()}><input type="checkbox" aria-label={"Select " + c.number} checked={!!selected[c.id]} onChange={(e) => { setSelected({ ...selected, [c.id]: e.target.checked }); setRateSel({ cid: null, ids: {} }); setProvSel({ cid: null, ids: {} }); }} /></td>
                    {vcols.map(([k], ki) => <td key={k} className={"ec" + (CT_RIGHT[k] ? " r" : "") + (ki === vcols.length - 1 ? " rowact-td" : "")} onClick={CT_EDIT[k] ? (e) => e.stopPropagation() : undefined}>{CT_CELLS[k](c, (patch, label) => onEdit(c.id, patch, label))}
                      {ki === vcols.length - 1 && <RowActions actions={[{ label: "Download contract (Excel)", Icon: FileDown, onClick: () => { downloadContractXlsx(c, ruleOn); toast(`Downloaded ${c.number} as Excel`); } }]}
                        more={[
                          { label: "Export rates", Icon: FileSpreadsheet, onClick: () => { downloadRatesXlsx([c], ruleOn); toast(`Exported ${(c.rows || []).length} rates for ${c.number}`); } },
                          { label: "Export provisions", Icon: ListOrdered, onClick: () => { const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, xlSheet(provisionsAoa([c])), "Provisions"); XLSX.writeFile(wb, `${c.number}_provisions.xlsx`); toast(`Exported ${(c.terms || []).length} provisions for ${c.number}`); } },
                          ...(c.file ? [{ label: "Open contract PDF", Icon: FileText, onClick: () => openDoc && openDoc(c.id, null) }] : []),
                        ]} />}
                    </td>)}
                  </tr>
                  {isOpen && <tr className="ctdet"><td colSpan={vcols.length + 2}><ContractDetail c={c} ruleOn={ruleOn} openDoc={openDoc} toast={toast} rsel={rateSel.cid === c.id ? rateSel.ids : {}} setRsel={(ids) => { setRateSel({ cid: c.id, ids }); if (Object.values(ids).some(Boolean)) { setSelected({}); setProvSel({ cid: null, ids: {} }); } }} onReorder={onReorder} onEditRate={(cid, rid, patch, label) => onEdit(cid, { rows: (contracts.find((x) => x.id === cid) || c).rows.map((x) => (x.id === rid ? { ...x, ...patch } : x)) }, label)} psel={provSel.cid === c.id ? provSel.ids : {}} setPsel={(ids) => { setProvSel({ cid: c.id, ids }); if (Object.values(ids).some(Boolean)) { setSelected({}); setRateSel({ cid: null, ids: {} }); } }} onOpenProvisions={onOpenProvisions} /></td></tr>}
                </React.Fragment>
              );
            })}
            {!rows.length && <tr><td colSpan={vcols.length + 2} className="empty">No contracts match these filters.</td></tr>}
          </tbody>
        </table>
      </div>

      {(() => { const rc = rows.find((x) => x.id === rateSel.cid); const picked = rc ? (rc.rows || []).filter((r) => rateSel.ids[r.id]) : []; return picked.length > 0 && (
        <BulkActionsBar label="Rate actions" count={picked.length} onDeselect={() => setRateSel({ cid: null, ids: {} })} icons={[
          { label: `Export selected rates from ${rc.number} (Excel)`, Icon: FileSpreadsheet, onClick: () => { downloadRatesXlsx([{ ...rc, rows: picked }], ruleOn); toast(`Exported ${picked.length} rate${picked.length === 1 ? "" : "s"} from ${rc.number}`); } },
          { label: `Export selected rates from ${rc.number} (CSV)`, Icon: Download, onClick: () => { exportRatesCsv(rc, picked, ruleOn); toast(`Exported ${picked.length} rate${picked.length === 1 ? "" : "s"} as CSV`); } },
        ]} />); })()}
      {(() => { const pc = rows.find((x) => x.id === provSel.cid); const picked = pc ? (pc.terms || []).filter((t) => provSel.ids[t.id]) : []; return picked.length > 0 && (
        <BulkActionsBar label="Provision actions" count={picked.length} onDeselect={() => setProvSel({ cid: null, ids: {} })} icons={[
          { label: `Export selected provisions from ${pc.number} (Excel)`, Icon: FileSpreadsheet, onClick: () => { exportProvisionsFile(pc, picked); toast(`Exported ${picked.length} provision${picked.length === 1 ? "" : "s"} from ${pc.number}`); } },
          { label: `Export selected provisions from ${pc.number} (CSV)`, Icon: Download, onClick: () => { exportProvisionsFile(pc, picked, "csv"); toast(`Exported ${picked.length} provision${picked.length === 1 ? "" : "s"} as CSV`); } },
          { label: "Open in Automations", Icon: ExternalLink, onClick: () => onOpenProvisions && onOpenProvisions() },
        ]} />); })()}
      <BulkActionsBar count={nSel} onDeselect={() => setSelected({})} icons={[
        { label: "Download selected contracts (Excel: details, rates and provisions)", Icon: FileSpreadsheet, onClick: () => { const pick = rows.filter((c) => selected[c.id]); downloadContractsXlsx(pick, ruleOn); toast(`Downloaded ${pick.length} contract${pick.length === 1 ? "" : "s"} as Excel`); } },
        { label: "Export rates for selected contracts (Excel)", Icon: ListOrdered, onClick: () => { const pick = rows.filter((c) => selected[c.id]); downloadRatesXlsx(pick, ruleOn); toast(`Exported rates for ${pick.length} contract${pick.length === 1 ? "" : "s"}`); } },
        { label: "Export selected contracts (CSV)", Icon: Download, onClick: exportCsv },
      ]} />
      {drow && <ExpectedDrawer row={drow} contract={cmap[drow.contractId]} ruleOn={ruleOn} setRuleOn={setRuleOn} onClose={() => setDrawerRow(null)} openDoc={openDoc} claims={claims} />}
    </div>
  );
}

/* ---------- Practice Data: Medicare RVUs (public CMS data, referenced by contracts and provisions) ----------
   PE RVUs and PE shares for 97010, 97110, 97112, 97140 and 97530 follow "[ATI] Pricing Engine Designs".
   Other values are illustrative for the demo; a real build loads the CMS PFS Relative Value File each year. */
const RVU_YEAR = 2025, RVU_CF = 32.3465;
const RVUS = [
  { cpt: "97010", desc: "Hot or cold packs", work: 0.06, pe: 0.13, mp: 0.01, mppr: false, status: "Bundled" },
  { cpt: "97032", desc: "Electrical stimulation, manual", work: 0.25, pe: 0.30, mp: 0.01, mppr: true },
  { cpt: "97035", desc: "Ultrasound", work: 0.21, pe: 0.22, mp: 0.01, mppr: true },
  { cpt: "97110", desc: "Therapeutic exercise", work: 0.45, pe: 0.43, mp: 0.01, mppr: true },
  { cpt: "97112", desc: "Neuromuscular re-education", work: 0.50, pe: 0.48, mp: 0.01, mppr: true },
  { cpt: "97116", desc: "Gait training", work: 0.40, pe: 0.35, mp: 0.01, mppr: true },
  { cpt: "97140", desc: "Manual therapy", work: 0.43, pe: 0.40, mp: 0.01, mppr: true },
  { cpt: "97161", desc: "PT evaluation, low complexity", work: 1.54, pe: 1.30, mp: 0.06, mppr: true },
  { cpt: "97530", desc: "Therapeutic activities", work: 0.44, pe: 0.62, mp: 0.01, mppr: true },
  { cpt: "97750", desc: "Physical performance test (FCE)", work: 0.45, pe: 0.53, mp: 0.02, mppr: true },
].map((r) => { const total = r2(r.work + r.pe + r.mp); return { ...r, total, share: r.pe / total, amount: r.status === "Bundled" ? 0 : r2(total * RVU_CF) }; });
const RVU_COLS = [["cpt", "CPT"], ["desc", "Description"], ["payer", "Payer"], ["work", "Work"], ["pe", "PE"], ["mp", "MP"], ["total", "Total"], ["share", "PE share"], ["cf", "Factor"], ["amount", "Amount"], ["mppr", "MPPR"], ["used", "Used by"]];
const RVU_RIGHT = { work: 1, pe: 1, mp: 1, total: 1, share: 1, cf: 1, amount: 1 };
const RVU_TIPS = { work: "Work RVU", pe: "Practice expense RVU", mp: "Malpractice RVU", total: "Total RVU", share: "Practice expense share of the total RVU", cf: "Conversion factor", amount: "Total RVU times the conversion factor" };
function rvuUsedBy(rv, contracts) {
  return contracts.filter((c) => {
    const pePrv = (c.terms || []).some((t) => /practice-expense|MPPR/i.test(`${t.summary} ${t.then}`));
    const medFs = Object.values(c.feeSchedules || {}).includes(FS_MEDICARE) && (c.rows || []).some((r) => r.cpt === rv.cpt);
    return (pePrv && rv.mppr) || medFs;
  });
}
/* ---------- Medicare RVUs: upload a CMS Relative Value File (CSV) ---------- */
const rvuRow = (cpt, desc, work, pe, mp) => {
  const total = r2(work + pe + mp);
  const bundled = cpt === "97010" || total === 0;
  return { cpt, desc, work, pe, mp, total, share: total ? pe / total : 0, mppr: /^97/.test(cpt) && !bundled, status: bundled ? "Bundled" : undefined, amount: bundled ? 0 : r2(total * RVU_CF) };
};
function splitCsvLine(line) {
  const out = []; let cur = "", q = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (q) { if (ch === '"' && line[i + 1] === '"') { cur += '"'; i++; } else if (ch === '"') q = false; else cur += ch; }
    else if (ch === '"') q = true; else if (ch === ",") { out.push(cur); cur = ""; } else cur += ch;
  }
  out.push(cur); return out.map((x) => x.trim());
}
/* Reads a CMS PPRRVU-style CSV: finds the header row, then HCPCS / description / work / non-facility PE / MP columns. */
function parseRvuCsv(text) {
  const lines = String(text).split(/\r?\n/).filter((l) => l.trim());
  const hi = lines.findIndex((l) => /hcpcs|cpt/i.test(l) && /work/i.test(l));
  if (hi < 0) throw new Error("No header row with HCPCS and WORK RVU columns was found.");
  const h = splitCsvLine(lines[hi]).map((x) => x.toUpperCase());
  const col = (re) => h.findIndex((x) => re.test(x));
  const iC = col(/^HCPCS|^CPT|^CODE$/), iM = col(/^MOD/), iD = col(/DESC/), iW = col(/WORK/), iP = col(/NON.?FAC.*PE|^PE RVU|PRACTICE EXPENSE/), iMp = col(/^MP|MALPRACTICE/);
  if ([iC, iW, iP, iMp].some((i) => i < 0)) throw new Error("The file is missing one of these columns: HCPCS, WORK RVU, NON-FAC PE RVU, MP RVU.");
  const rows = [];
  lines.slice(hi + 1).forEach((l) => {
    const c = splitCsvLine(l); const cpt = (c[iC] || "").toUpperCase();
    if (!/^[0-9A-Z]\d{3}[0-9A-Z]$/.test(cpt) || (iM >= 0 && c[iM])) return;
    const n = (i) => { const v = parseFloat(c[i]); return isNaN(v) ? 0 : v; };
    rows.push(rvuRow(cpt, iD >= 0 ? c[iD] : "", n(iW), n(iP), n(iMp)));
  });
  if (!rows.length) throw new Error("No codes were found under the header row.");
  return rows;
}
const RVU_SAMPLE_2026 = ["HCPCS,MOD,DESCRIPTION,WORK RVU,NON-FAC PE RVU,MP RVU",
  ...RVUS.map((r) => { const bump = { "97110": 0.01, "97112": 0.02, "97140": -0.01, "97530": 0.02, "97161": 0.03, "97750": 0.01 }[r.cpt] || 0; return [r.cpt, "", `"${r.desc}"`, r.work.toFixed(2), (r.pe + bump).toFixed(2), r.mp.toFixed(2)].join(","); }),
  '97164,,"PT re-evaluation",0.75,0.80,0.03'].join("\n");
const RVU_STEPS = ["Reading the file", "Finding codes and RVU columns", "Comparing with the current table"];
function RvuUploadModal({ current, onClose, onPublish }) {
  const fileRef = useRef(null);
  const [year, setYear] = useState(current.year + 1);
  const [pick, setPick] = useState(null); // { name, text } | { name, err }
  const [stage, setStage] = useState("pick"); // pick | load | review
  const [step, setStep] = useState(0);
  const [result, setResult] = useState(null);
  const take = (list) => { const f = [...list][0]; if (!f) return; if (!/\.csv$|\.txt$/i.test(f.name)) { setPick({ name: f.name, err: "Save the CMS file as CSV, then upload it again." }); return; } const rd = new FileReader(); rd.onload = () => setPick({ name: f.name, text: String(rd.result) }); rd.readAsText(f); };
  useEffect(() => {
    if (stage !== "load") return;
    if (step < RVU_STEPS.length) { const t = setTimeout(() => setStep(step + 1), PACE); return () => clearTimeout(t); }
    try {
      const rows = parseRvuCsv(pick.text);
      const old = Object.fromEntries(current.rows.map((r) => [r.cpt, r]));
      const changed = rows.filter((r) => old[r.cpt] && Math.abs(old[r.cpt].total - r.total) > 0.0001);
      const added = rows.filter((r) => !old[r.cpt]);
      setResult({ rows, changed, added, same: rows.length - changed.length - added.length, old }); setStage("review");
    } catch (e) { setResult({ err: e.message }); setStage("review"); }
  }, [stage, step]); // eslint-disable-line
  if (stage === "load") return (
    <DSModal width={560} title={"Reading " + pick.name} onClose={() => setStage("pick")} tertiary={{ label: "Cancel", onClick: () => setStage("pick") }}>
      <div className="acml">
        <div className="acml-bar" role="progressbar" aria-valuemin={0} aria-valuemax={RVU_STEPS.length} aria-valuenow={step}><span style={{ width: (step / RVU_STEPS.length) * 100 + "%" }} /></div>
        <div className="acml-list">{RVU_STEPS.map((t, i) => <div key={t} className={"acml-row" + (i < step ? " done" : i === step ? " cur" : "")}>{i < step ? <CheckCircle2 size={18} className="acml-ok" /> : i === step ? <Loader2 size={18} className="spin acml-sp" /> : <Circle size={18} className="acml-wait" />}<span className="grow">{t}</span>{i < step && <span className="acml-done">Done</span>}</div>)}</div>
      </div>
    </DSModal>
  );
  if (stage === "review") {
    if (result.err) return (
      <DSModal width={560} title="This file could not be read" onClose={onClose} tertiary={{ label: "Cancel", onClick: onClose }} primary={{ label: "Choose another file", onClick: () => { setPick(null); setStage("pick"); setStep(0); } }}>
        <p className="acm-p">{result.err}</p>
      </DSModal>
    );
    const list = [...result.changed, ...result.added];
    return (
      <DSModal width={620} title={`Review CY ${year} RVUs`} onClose={onClose} tertiary={{ label: "Cancel", onClick: onClose }} primary={{ label: `Publish CY ${year} RVUs`, onClick: () => onPublish(year, result.rows, pick.name) }}>
        <p className="acm-p">{result.rows.length} codes found in {pick.name}. {result.changed.length} changed, {result.added.length} new and {result.same} unchanged compared with CY {current.year}.</p>
        {list.length > 0 && (
          <div className="rvtbl"><table className="gtbl ctnest">
            <thead><tr><th>CPT</th><th>Description</th><th className="r">PE RVU</th><th className="r">Total RVU</th><th className="r">National amount</th></tr></thead>
            <tbody>{list.map((r) => { const o = result.old[r.cpt]; return (
              <tr key={r.cpt}><td className="mono b">{r.cpt}</td><td>{r.desc}{!o && <> <Chip tone="navy">New</Chip></>}</td>
                <td className="r mono">{o && o.pe !== r.pe ? <><s className="muted">{o.pe.toFixed(2)}</s> {r.pe.toFixed(2)}</> : r.pe.toFixed(2)}</td>
                <td className="r mono">{o ? <><s className="muted">{o.total.toFixed(2)}</s> {r.total.toFixed(2)}</> : r.total.toFixed(2)}</td>
                <td className="r mono">{o ? <><s className="muted">{fmt(o.amount)}</s> {fmt(r.amount)}</> : fmt(r.amount)}</td></tr>
            ); })}</tbody>
          </table></div>
        )}
      </DSModal>
    );
  }
  return (
    <DSModal width={600} title="Upload CMS RVU file" onClose={onClose} tertiary={{ label: "Cancel", onClick: onClose }} primary={{ label: "Continue", disabled: !pick || !!pick.err, onClick: () => { setStep(0); setStage("load"); } }}>
      <div className="acm">
        <p className="acm-p">Upload the Physician Fee Schedule Relative Value File that CMS publishes each year. The table keeps one version per calendar year.</p>
        <label className="acm-f"><span className="b">Calendar year</span>
          <select className="acm-sel" value={year} onChange={(e) => setYear(Number(e.target.value))}>{[current.year + 1, current.year].map((y) => <option key={y} value={y}>CY {y}{y === current.year ? " (replace current)" : ""}</option>)}</select>
        </label>
        <div className="acm-drop" onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); take(e.dataTransfer.files); }}>
          <span className="acm-ic"><FileUp size={20} /></span>
          <div className="acm-dt">Drop the RVU file here</div>
          <div className="muted">CSV with HCPCS, WORK RVU, NON-FAC PE RVU and MP RVU columns</div>
          <input ref={fileRef} type="file" accept=".csv,.txt" hidden onChange={(e) => { take(e.target.files); e.target.value = ""; }} />
          <button className="btn acm-browse" onClick={() => fileRef.current.click()}><Plus size={16} />Browse files</button>
        </div>
        {pick && <div className="acm-files"><div className="acm-file"><FileText size={16} /><span className="grow ellip">{pick.name}</span>{pick.err && <span className="neg small">{pick.err}</span>}<button className="icon" aria-label={"Remove " + pick.name} onClick={() => setPick(null)}><X size={14} /></button></div></div>}
        <div className="acm-links"><button onClick={() => setPick({ name: `PPRRVU${String(year).slice(2)}_JAN.csv`, text: year === current.year ? RVU_SAMPLE_2026.replace(/\n97164.*$/, "") : RVU_SAMPLE_2026 })}><FileText size={16} />Load sample CMS file (CY {year})</button></div>
      </div>
    </DSModal>
  );
}

/* RVUs page. Medicare (CMS) codes plus payers that publish their own RVU-based rates (for example a state workers' comp
   schedule). Two views: Medicare (default) and Non Medicare. New lines can be added by hand and edited in the table. */
const MED_PAYER = "Medicare (CMS)";
const isMed = (r) => !r.payer || r.payer === MED_PAYER;
const rvuDerive = (r) => { const total = r2((Number(r.work) || 0) + (Number(r.pe) || 0) + (Number(r.mp) || 0)); const cf = isMed(r) ? RVU_CF : Number(r.cf) || RVU_CF; return { ...r, total, share: total ? (Number(r.pe) || 0) / total : 0, amount: r.status === "Bundled" ? 0 : r2(total * cf), cf }; };
const NON_MED_RVUS = [
  { cpt: "97110", desc: "Therapeutic exercise", work: 0.45, pe: 0.43, mp: 0.01, mppr: true, payer: "Lakeshore Casualty", cf: 58.25, note: "MA workers' comp fee schedule" },
  { cpt: "97140", desc: "Manual therapy", work: 0.43, pe: 0.40, mp: 0.01, mppr: true, payer: "Lakeshore Casualty", cf: 58.25, note: "MA workers' comp fee schedule" },
  { cpt: "97530", desc: "Therapeutic activities", work: 0.44, pe: 0.62, mp: 0.01, mppr: true, payer: "Lakeshore Casualty", cf: 58.25, note: "MA workers' comp fee schedule" },
  { cpt: "97750", desc: "Physical performance test (FCE)", work: 0.45, pe: 0.53, mp: 0.02, mppr: false, payer: "Lakeshore Casualty", cf: 58.25, note: "MA workers' comp fee schedule" },
  { cpt: "97110", desc: "Therapeutic exercise", work: 0.45, pe: 0.43, mp: 0.01, mppr: true, payer: "Keystone Health Partners", cf: 26.10, note: "CT Medicaid RBRVS" },
  { cpt: "97112", desc: "Neuromuscular re-education", work: 0.50, pe: 0.48, mp: 0.01, mppr: true, payer: "Keystone Health Partners", cf: 26.10, note: "CT Medicaid RBRVS" },
].map((r) => rvuDerive(r));
/* codes the demo knows: the CMS file plus the charge master and code names, each with its description */
const KNOWN_CPTS = (() => { const m = {}; RVUS.forEach((r) => { m[r.cpt] = r.desc; }); Object.keys(CHARGE_MASTER).forEach((c) => { if (!m[c]) m[c] = CPT[c] || ""; }); Object.entries(CPT).forEach(([c, d]) => { if (!m[c]) m[c] = d; }); return Object.entries(m).sort(([a], [b]) => a.localeCompare(b)).map(([c, d]) => [c, d ? `${c} · ${d}` : c]); })();
const mpprLabel = (r) => (r.mppr == null ? "" : r.mppr ? "Eligible" : r.status || "Not eligible");
const mpprChip = (l) => (l === "Eligible" ? <Chip tone="teal">Eligible</Chip> : <Chip>{l}</Chip>);
const RVU_KEY = (r) => (r.id || r.cpt + "|" + (r.payer || MED_PAYER));
function RvuPage({ contracts, toast, rvu, setRvu }) {
  const [upOpen, setUpOpen] = useState(false);
  const ALL = rvu.rows.map((r) => (r.payer ? r : { ...r, payer: MED_PAYER }));
  const [view, setView] = useState("med");
  const [q, setQ] = useState("");
  const [cols, setCols] = useState(() => Object.fromEntries(RVU_COLS.map(([k]) => [k, true])));
  const [selected, setSelected] = useState({});
  const usedOf = (r) => (isMed(r) ? rvuUsedBy(r, contracts) : contracts.filter((c) => c.masterPayer === r.payer && (c.rows || []).some((x) => x.cpt === r.cpt || x.cpt === "All PT codes")));
  /* one table; the views only filter it */
  let rows = view === "all" ? ALL : ALL.filter((r) => (view === "med" ? isMed(r) : !isMed(r)));
  if (q) rows = rows.filter((r) => (r.cpt + " " + r.desc + " " + r.payer).toLowerCase().includes(q.toLowerCase()));
  const vcols = RVU_COLS.filter(([k]) => cols[k] && !(k === "cf" && view === "med")); /* Medicare uses the one CMS conversion factor, so that column only shows for other payers */
  const n2 = (v) => (v == null || v === "" ? "" : Number(v).toFixed(2));
  const payers = [MED_PAYER, ...new Set(contracts.map((c) => c.masterPayer))];
  const setRow = (key, patch, label) => { setRvu({ ...rvu, rows: rvu.rows.map((r) => (RVU_KEY(r) === key ? rvuDerive({ ...r, ...patch }) : r)) }); if (label) toast(`${label} updated`); };
  const addRow = () => {
    const id = "m" + Date.now();
    const r = rvuDerive({ id, manual: true, cpt: "", desc: "", work: "", pe: "", mp: "", mppr: null, status: "", payer: view === "non" ? payers.find((p) => p !== MED_PAYER) || "" : MED_PAYER, cf: RVU_CF });
    setRvu({ ...rvu, rows: [r, ...rvu.rows] }); setQ("");
    setTimeout(() => { const el = document.querySelector(`[data-rvu="${id}"] .ecell`); if (el) el.click(); }, 60);
  };
  const delRow = (key) => { setRvu({ ...rvu, rows: rvu.rows.filter((r) => RVU_KEY(r) !== key) }); toast("Line removed"); };
  const plain = { cpt: (r) => r.cpt, desc: (r) => r.desc, payer: (r) => r.payer, work: (r) => n2(r.work), pe: (r) => n2(r.pe), mp: (r) => n2(r.mp), total: (r) => n2(r.total), share: (r) => (r.share * 100).toFixed(1) + "%", cf: (r) => n2(r.cf), amount: (r) => fmt(r.amount), mppr: (r) => mpprLabel(r) || "Not set", used: (r) => usedOf(r).map((c) => c.number).join("; ") };
  const num = (r, k, label) => r.manual ? <SheetCell type="decimal" miss={r[k] === "" || r[k] == null} value={r[k] === "" || r[k] == null ? "" : String(r[k])} onSave={(v) => setRow(RVU_KEY(r), { [k]: Number(v) })} display={r[k] === "" || r[k] == null ? <span className="muted">-</span> : n2(r[k])} /> : n2(r[k]);
  const cell = {
    ...plain,
    cpt: (r) => r.manual ? <ComboCell options={KNOWN_CPTS} miss={!r.cpt} value={r.cpt} placeholder="Select code" display={<span className="mono b">{r.cpt}</span>} check={(v) => (/^(\d{5}|[A-Z]\d{4})$/i.test(String(v).trim()) ? "" : "Enter a 5-character code, like 97110")} onSave={(v) => { const k = RVUS.find((x) => x.cpt === v); const blank = (f) => r[f] === "" || r[f] == null;
                      setRow(RVU_KEY(r), { cpt: v, desc: r.desc || (k && k.desc) || CPT[v] || "", ...(k ? { ...(blank("work") ? { work: k.work } : {}), ...(blank("pe") ? { pe: k.pe } : {}), ...(blank("mp") ? { mp: k.mp } : {}), ...(r.mppr == null ? { mppr: !!k.mppr, status: k.status || "" } : {}) } : {}) });
                      if (k) toast(`Filled ${v} from the CMS ${rvu.year} file: description, RVUs and MPPR. You can change any of them.`); }} /> : <span className="mono b">{r.cpt}</span>,
    desc: (r) => r.manual ? <SheetCell value={r.desc} onSave={(v) => setRow(RVU_KEY(r), { desc: v })} display={r.desc ? <span className="ctd-tx" title={r.desc}>{r.desc}</span> : <span className="muted">Add description</span>} /> : <span title={r.desc + (r.note ? " · " + r.note : "")}>{r.desc}</span>,
    payer: (r) => r.manual ? <SelCell miss={!r.payer} value={r.payer} options={payers} onSave={(v) => setRow(RVU_KEY(r), { payer: v })} /> : <span className="rvu-payer" title={r.note ? r.payer + ": " + r.note : undefined}>{r.payer}</span>,
    work: (r) => num(r, "work"), pe: (r) => num(r, "pe"), mp: (r) => num(r, "mp"),
    cf: (r) => r.manual && !isMed(r) ? <SheetCell type="decimal" value={String(r.cf)} onSave={(v) => setRow(RVU_KEY(r), { cf: Number(v) })} display={n2(r.cf)} /> : <span title={isMed(r) ? "CMS conversion factor" : "Payer conversion factor"}>{n2(r.cf)}</span>,
    amount: (r) => <span className="mono">{fmt(r.amount)}</span>,
    mppr: (r) => r.manual ? <SelCell miss={r.mppr == null} value={mpprLabel(r)} options={["Eligible", "Not eligible", "Bundled"]} render={mpprChip} onSave={(v) => setRow(RVU_KEY(r), { mppr: v === "Eligible", status: v === "Bundled" ? "Bundled" : "" })} /> : mpprChip(mpprLabel(r)),
    used: (r) => { const u = usedOf(r); return u.length ? <span className="nowrap" title={u.map((c) => `${c.number}, ${c.masterPayer}`).join("\n")}>{u[0].number}{u.length > 1 ? <span className="muted"> +{u.length - 1}</span> : null}</span> : <span className="muted">Not used</span>; },
  };
  const nSel = rows.filter((r) => selected[RVU_KEY(r)]).length;
  const allOn = rows.length > 0 && nSel === rows.length;
  const exportCsv = () => { const pick = rows.filter((r) => selected[RVU_KEY(r)]); downloadCsv(`rvus_${view === "med" ? "medicare" : view === "non" ? "non_medicare" : "all"}_${rvu.year}.csv`, vcols.map(([, l]) => l), pick.map((r) => vcols.map(([k]) => plain[k](r)))); toast(`Exported ${pick.length} code${pick.length === 1 ? "" : "s"}`); };
  const views = [{ k: "all", label: `All (${ALL.length})` }, { k: "med", label: `Medicare (${ALL.filter(isMed).length})` }, { k: "non", label: `Non Medicare (${ALL.filter((r) => !isMed(r)).length})` }];
  const editable = { cpt: 1, desc: 1, payer: 1, work: 1, pe: 1, mp: 1, cf: 1, mppr: 1 };
  return (
    <div className="page fillpage tp">
      <TableHeaderBar title="RVUs" views={views} view={view} onView={(k) => { setView(k); setSelected({}); }}
        action={<div className="rvu-acts"><DsBtn kind="secondary" prefix={<Plus size={16} />} onClick={addRow}>Add</DsBtn><div className="sbtn"><button className="sbtn-main" onClick={() => setUpOpen(true)}><Upload size={16} />Upload RVU file</button></div></div>}
        config={<ColumnsConfig defs={RVU_COLS} cols={cols} setCols={setCols} />} />
      <div className="tblwrap fill">
        <table className="gtbl rvut">
          <thead><tr>
            <th className="sel"><input type="checkbox" aria-label="Select all codes" ref={(el) => { if (el) el.indeterminate = nSel > 0 && !allOn; }} checked={allOn} disabled={!rows.length} onChange={() => setSelected(allOn ? {} : Object.fromEntries(rows.map((r) => [RVU_KEY(r), true])))} /></th>
            {vcols.map(([k, l]) => <th key={k} className={(RVU_RIGHT[k] ? "r" : "") + (k === "desc" ? " rvu-desc-h" : "")} title={RVU_TIPS[k]}>{l}</th>)}
          </tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={RVU_KEY(r)} data-rvu={r.id || undefined} className={r.manual ? "rvu-new" : ""}>
                <td className="sel"><input type="checkbox" aria-label={"Select " + (r.cpt || "new line")} checked={!!selected[RVU_KEY(r)]} onChange={(e) => setSelected({ ...selected, [RVU_KEY(r)]: e.target.checked })} /></td>
                {vcols.map(([k], ki) => <td key={k} className={(RVU_RIGHT[k] ? "r mono" : "") + (k === "desc" ? " rvu-desc" : "") + (r.manual && editable[k] ? " ec" : "") + (ki === vcols.length - 1 && r.manual ? " rowact-td" : "")}>{cell[k](r)}
                  {ki === vcols.length - 1 && r.manual && <RowActions actions={[{ label: "Remove line", Icon: Trash2, onClick: () => delRow(RVU_KEY(r)) }]} />}</td>)}
              </tr>
            ))}
            {!rows.length && <tr><td colSpan={vcols.length + 1} className="empty">{view === "non" ? "No non-Medicare rates yet. Add a line to enter one." : "No codes match."}</td></tr>}
          </tbody>
        </table>
      </div>
      {upOpen && <RvuUploadModal current={rvu} onClose={() => setUpOpen(false)} onPublish={(year, up, name) => { setUpOpen(false); setRvu({ year, rows: [...up.map((r) => ({ ...r, payer: MED_PAYER })), ...rvu.rows.filter((r) => !isMed(r))], source: name + ", uploaded today" }); setSelected({}); toast(`Published CY ${year} RVUs: ${up.length} codes from ${name}`); }} />}
      <BulkActionsBar count={nSel} onDeselect={() => setSelected({})} icons={[{ label: "Export selected codes (CSV)", Icon: Download, onClick: exportCsv }]} />
    </div>
  );
}

/* ---------- Automation > Automations: Rules tab (from the Air screen). Counts are the ones shown in Air.
   The Contracts section with Provisions is new: the Round 4 summary nests contract provisions under Rules. ---------- */
const RULE_SECTIONS = [
  { h: "Claims", items: [
    { icon: UserRound, t: "Athelas claim assignment", n: 0, d: "Assign claims owned by Athelas and payers." },
    { icon: ListX, t: "Billing", n: 91, d: "Rules that create and modify submission payloads when a claim is created or updated." },
    { icon: Code, t: "Coding", n: 0, d: "Rules that drive coding suggestions." },
    { icon: Shield, t: "Submission blocking", n: 327, d: "Block claims from being submitted after import and processing." },
    { icon: UserRound, t: "Claim assignment", n: 1, d: "Assign claims owned by the site and patient." },
  ] },
  { h: "Appointments", items: [
    { icon: CalendarDays, t: "Appointments", n: 20, d: "Rules triggered on appointment events." },
    { icon: FileText, t: "Clinical documentation", n: 0, d: "Rules over EHR clinical notes." },
    { icon: BadgeCheck, t: "Eligibility", n: 93, d: "Rules over eligibility responses." },
    { icon: ReceiptText, t: "Post-visit PR", n: 5, d: "Patient-responsibility rules after the visit." },
    { icon: Banknote, t: "Pre-visit PR", n: 278, d: "Patient-responsibility rules before the visit." },
  ] },
  { h: "Remittance", items: [
    { icon: FilePen, t: "Adjustments", n: 179, d: "Adjustment rules applied after remit posting." },
    { icon: Landmark, t: "Bank deposits", n: 100, d: "Rules around bank deposits." },
    { icon: Newspaper, t: "Claim remit posting", n: 302, d: "Rules for claim-level remit posting." },
    { icon: ClipboardPlus, t: "Encounter adjustments", n: 16, d: "Adjustments at the encounter level." },
    { icon: ReceiptText, t: "Remittance posting", n: 235, d: "Rules that modify how a remittance is used to post to a claim." },
  ] },
  { h: "Import", items: [
    { icon: Pencil, t: "Claim modifying", n: 4, d: "Rules for splitting, editing, and removing procedures during import." },
    { icon: LogIn, t: "Import normalization", n: 1, d: "Clean-up rules for importing external EHR data into RCM." },
    { icon: BadgeCheck, t: "Claim blocking", n: 8, d: "Block claims from being created during import." },
  ] },
  { h: "Other", items: [
    { icon: NotebookText, t: "PT note types", n: 1, d: "Rules over PT note types." },
    { icon: LayoutGrid, t: "Templates", n: 20, d: "Template-driven rules." },
  ] },
];
/* Provisions from payer contracts, grouped by what they do to the expected amount */
const PROV_TYPES = [
  { k: "seq", icon: Percent, t: "Sequestration", d: "Medicare payment cut of 2% of its share.", test: (x) => /sequestration/i.test(x) },
  { k: "mppr", icon: ArrowDownWideNarrow, t: "Multiple procedure reduction", d: "MPPR: the unit with the highest PE RVU is paid in full, the practice-expense part of others is cut.", test: (x) => /practice-expense|MPPR/i.test(x) },
  { k: "units", icon: Hash, t: "Unit limits", d: "Cap the eligible units paid per visit.", test: (x) => /at most \d+ units|\b\d highest/i.test(x) },
  { k: "cap", icon: Layers, t: "Visit rates and caps", d: "Flat visit rates and lesser-of caps on a visit.", test: (x) => /flat|per visit|lower|whichever|\bcap\b/i.test(x) },
  { k: "carve", icon: Scissors, t: "Carve-outs", d: "Codes paid at their own rate on top of the visit rate.", test: (x) => /carved out|carve/i.test(x) },
  { k: "mod", icon: Percent, t: "Modifier reductions", d: "CQ and CO assistant reductions and other modifier rules.", test: (x) => /\bCQ\b|\bPTA\b|modifier/i.test(x) },
  { k: "esc", icon: TrendingUp, t: "Escalators", d: "Annual rate increases written in the contract.", test: (x) => /escalat|\b(rise|increase)s?\b/i.test(x) },
  { k: "appeal", icon: CalendarClock, t: "Appeal windows", d: "Deadlines to dispute an underpayment with each payer.", test: (x, t) => t.category === "Appeals" },
  { k: "state", icon: MapPin, t: "State and authorization", d: "State requirements and authorization limits that hold claims.", test: (x, t) => t.category === "State" || t.category === "Authorization" || t.category === "License" },
];
const provTypeOf = (t) => { const x = `${t.summary} ${t.when || ""} ${t.then || ""}`; return (PROV_TYPES.find((p) => p.test(x, t)) || PROV_TYPES[PROV_TYPES.length - 1]).k; };
/* ---------- Automations > Rules > a rule type: full-page list of its rules (Air pattern) ----------
   Billing rows follow the Air Billing screen. Provisions are built from the contracts in the demo. */
const BILLING_RULES = [
  ["BIL-14", "Athelas WPT", "Passed", "Override Site NPI for Three Procedure Claims Automatically", "Override site NPI and billing NPI", 0, "D"],
  ["BIL-160", "Athelas", "Published", "Flags Replace ICD-10 code M50.92 with M50.90", "Substitute Icd10 Code", 0, "D"],
  ["BIL-207", "Athelas", "Published", "Override Premera Place of Service 10 to 2", "Override place of service code", 0, "D"],
  ["BIL-208", "Athelas", "Published", "If the payer is PREMERA BLUE CROSS, substitute modifier on all procedures", "Substitute Modifier On All Procedures", 0, "D"],
  ["BIL-240", "Athelas", "Published", "Fix procedure diagnosis code pointers to valid levels", "Fix All Procedures Diagnosis Code Pointers", 0, "D"],
  ["BIL-250", "Athelas", "Published", "Replace Discontinued CPT 73550 with 73551", "Substitute Cpt Codes", 0, "D"],
  ["BIL-251", "Athelas", "Published", "Replace discontinued CPT 97001 with CPT 97162", "Substitute Cpt Codes", 0, "D"],
  ["BIL-252", "Athelas", "Published", "Replace deleted CPT code 99201 with 99202", "Substitute Cpt Codes", 0, "D"],
  ["BIL-264", "Athelas", "Published", "Strip Invalid Characters From Address Lines", "Revalidate Addresses", 0, "D"],
  ["BIL-271", "Athelas", "Published", "Correct Procedure Diagnosis Code Pointers", "Remove Out Of Range Procedure Pointers", 1, "D"],
  ["BIL-388", "Athelas", "Published", "Replace XBP prefix with P9H for payer 4112", "Replace Member Id Prefix", 0, "PD"],
  ["BIL-488", "Athelas", "Published", "Set Place of Service Home for Home Visit CPT Codes", "Override place of service code", 0, "P"],
  ["BIL-1081", "Athelas", "Published", "Auto-populate blank procedure descriptions with the CPT description", "Fill In Blank Procedure Descriptions", 0, ""],
  ["BIL-1087", "Athelas", "Published", "Replace discontinued CPT S0020 with J0665 and units", "Substitute Cpt Codes", 0, ""],
  ["BIL-1093", "Athelas", "Published", "Replace deprecated OT reevaluation code 97004 with 97168", "Substitute Cpt Codes", 0, ""],
  ["BIL-1112", "Athelas", "Published", "Remove hyphens from member ID for claim submission", "Find And Replace Text In Member Id", 0, ""],
  ["BIL-1351", "Athelas", "Published", "Populate J1100 procedure description from CPT", "Fill In Blank Procedure Descriptions", 0, "TN"],
  ["BIL-1632", "Athelas", "Published", "Fill J3301 procedure description on resubmission", "Fill In Blank Procedure Descriptions", 0, "TN"],
  ["BIL-1944", "Athelas", "Published", "Add Claim Level Adjustments for Georgia Medicaid", "[FLAG-BASED] Add claim level adjustment", 0, "D"],
  ["BIL-15119", "Athelas", "Published", "Replace retired J2370 HCPCS code with J2371", "Substitute Cpt Codes", 0, "JM"],
].map(([id, scope, state, name, action, more, owner]) => ({ id, scope, scopeIcon: scope === "Athelas" ? Globe : Building2, state, status: "Active", name, calcs: [{ icon: Workflow, label: action }], more, summary: "", owner, pri: null }));
const OWNERS = ["MA", "SY", "SP", "RC", "KS", "LR"];
function provCalc(t, c) {
  if (t.calcSpec) { const ch = specChip(t.calcSpec.calc.kind, t.calcSpec.calc.value); if (ch) return [{ icon: ch[0], label: ch[1] }]; }
  const x = `${t.summary} ${t.when || ""} ${t.then || ""}`, k = provTypeOf(t);
  const money = (x.match(/\$\d+(?:\.\d+)?/) || [])[0], pct = (x.match(/\d+(?:\.\d+)?%/) || [])[0], days = (x.match(/(\d+) days/) || [])[1];
  if (k === "seq") return [{ icon: Percent, label: "Sequestration · 2%" }];
  if (k === "mppr") return [{ icon: Percent, label: "MPPR · 50% of PE" }];
  if (k === "units") return [{ icon: Hash, label: "Unit max · " + ((x.match(/(\d+) (?:highest|units|eligible)/) || [])[1] || 4) }];
  if (k === "cap") return [{ icon: /lower|whichever|cap/i.test(x) ? ArrowDownWideNarrow : Layers, label: (/lower|whichever|cap/i.test(x) ? "Visit cap · " : "Base rate · ") + (money || "contract") }];
  if (k === "carve") { const codes = [...new Set(x.match(/97\d{3}/g) || [])]; return [{ icon: Scissors, label: "Carve-out · " + (codes[0] || "") }, ...codes.slice(1, 2).map((cd) => ({ icon: Scissors, label: "Carve-out · " + cd }))]; }
  if (k === "mod") return [{ icon: Percent, label: "Modifier CQ · " + (pct || c.ptaPct + "%") }];
  if (k === "esc") return [{ icon: TrendingUp, label: "Escalator · +" + (pct || c.escalatorPct + "%") }];
  if (k === "appeal") return [{ icon: CalendarClock, label: "Appeal · " + (days || "") + " days" }];
  return [{ icon: MapPin, label: "Hold claim" }];
}
function specName(k, v, c) {
  const m = (x) => "$" + Number(x || 0).toFixed(2);
  return { flat: `Flat visit rate (${m(v)})`, base: `Base fee schedule rate (${m(v)} / unit)`, cap: `Visit cap, lesser of (${m(v)})`, mppr: `MPPR multi-unit therapy reduction (${v || 50}% PE)`, units: `Unit maximum per visit (${v || 4} units)`, carve: `Carve-out (${m(v)} per service)`, carve2: "Work hardening carve-out ($250 + $100 per added hour)", mod: `PTA / OTA assistant modifier (CQ, ${v}%)`, esc: `Annual rate escalator (+${v}%)`, appeal: `Appeal window (${v} days)`, seq: `Medicare sequestration (${v || 2}% of Medicare share)` }[k];
}
function specChip(k, v) {
  return { flat: [Layers, "Base rate · $" + v], base: [Layers, "Base rate · $" + v + " / unit"], cap: [ArrowDownWideNarrow, "Visit cap · $" + v], mppr: [Percent, "MPPR · " + (v || 50) + "% of PE"], units: [Hash, "Unit max · " + (v || 4)], carve: [Scissors, "Carve-out · $" + v], carve2: [Scissors, "Carve-out · $250 + $100/hr"], mod: [Percent, "Modifier CQ · " + v + "%"], esc: [TrendingUp, "Escalator · +" + v + "%"], appeal: [CalendarClock, "Appeal · " + v + " days"], seq: [Percent, "Sequestration · " + (v || 2) + "%"] }[k];
}
function provName(t, c) {
  if (t.title) return t.title;
  if (t.calcSpec) { const n = specName(t.calcSpec.calc.kind, t.calcSpec.calc.value, c); if (n) return n; }
  const x = `${t.summary} ${t.when || ""} ${t.then || ""}`, k = provTypeOf(t);
  const money = (x.match(/\$\d+(?:\.\d+)?/) || [])[0], pct = (x.match(/\d+(?:\.\d+)?%/) || [])[0], days = (x.match(/(\d+) days/) || [])[1];
  const m2 = (v) => (v ? "$" + Number(v.slice(1)).toFixed(2) : "");
  if (k === "seq") return "Medicare sequestration (2% of Medicare share)";
  if (k === "mppr") return "MPPR multi-unit therapy reduction (50% PE)";
  if (k === "units") return "Unit maximum per visit (" + ((x.match(/(\d+) (?:highest|units|eligible)/) || [])[1] || 4) + " units)";
  if (k === "cap") return /lower|whichever|cap/i.test(x) ? `Visit cap, lesser of (${m2(money)})` : `Flat visit rate (${m2(money)})`;
  if (k === "carve") return /97750/.test(x) ? "FCE carve-out (97750, $350.00)" : "Work hardening carve-out ($250 + $100 per added hour)";
  if (k === "mod") return `PTA / OTA assistant modifier (CQ, ${pct || c.ptaPct + "%"})`;
  if (k === "esc") return `Annual rate escalator (+${pct || c.escalatorPct + "%"})`;
  if (k === "appeal") return `Appeal window (${days} days)`;
  return ruleTitle(c, t);
}
/* Only the six scenarios in "[ATI] Pricing Engine Designs" (Notion, Dec 18), one sample contract each. Appeal windows are not pricing provisions. */
const SCENARIO_OF = { granite: 1, bayview: 2, pioneer: 3, lakeshore: 4, meridian: 5, coastal: 6 };
const allProvTerms = (contracts) => contracts.slice().sort((a, b) => (SCENARIO_OF[a.id] || 99) - (SCENARIO_OF[b.id] || 99) || String(a.number).localeCompare(String(b.number))).flatMap((c) => (c.terms || []).filter((t) => t.category !== "Appeals").map((t, i) => ({ t, c, i })));
const scenarioTerms = (contracts) => contracts.filter((c) => SCENARIO_OF[c.id]).sort((a, b) => SCENARIO_OF[a.id] - SCENARIO_OF[b.id]).flatMap((c) => (c.terms || []).filter((t) => t.category !== "Appeals").map((t, i) => ({ t, c, i })));
/* Provision IDs stay fixed: the ones on file get PRV-101 and up in scenario order; approved provisions keep their request ID */
let PRV_IDS = null;
let PRV_NEXT = 301;
const prvIdOf = (t) => { if (t.prvId) return t.prvId; if (!PRV_IDS) { PRV_IDS = {}; allProvTerms(DEFAULT_CONTRACTS).forEach(({ t: x }, k) => { PRV_IDS[x.id] = "PRV-" + (101 + k); }); } if (!PRV_IDS[t.id]) PRV_IDS[t.id] = "PRV-" + PRV_NEXT++; return PRV_IDS[t.id]; };
function provRows(contracts, ruleOn) {
  let n = 100;
  const rank = (c, t) => { const o = pricingOrder(c).findIndex((x) => x.id === t.id); return o < 0 ? 999 : o; };
  const list = allProvTerms(contracts); const cIdx = {}; list.forEach(({ c }) => { if (cIdx[c.id] == null) cIdx[c.id] = Object.keys(cIdx).length; });
  return list.slice().sort((a, b) => cIdx[a.c.id] - cIdx[b.c.id] || rank(a.c, a.t) - rank(b.c, b.t) || a.i - b.i).map(({ t, c, i }) => {
    const calcs = provCalc(t, c);
    return { cid: c.id, tid: t.id, start: t.start || "", end: t.end || "", cStart: c.effectiveStart, cEnd: c.effectiveEnd, id: prvIdOf(t) + (++n ? "" : ""), scope: c.masterPayer, scopeIcon: Building2, contract: SCENARIO_OF[c.id] ? `${c.number}, scenario ${SCENARIO_OF[c.id]}` : c.number, state: "Published", status: t.ruleKey && !SCENARIO_OF[c.id] && ruleOn && !ruleOn[c.id + ":" + t.ruleKey] ? "Inactive" : "Active", name: provName(t, c), calcs: calcs.slice(0, 1), more: calcs.length - 1, summary: t.summary, owner: OWNERS[(n + i) % OWNERS.length], pri: isPricingTerm(t) ? (t.priority ?? pricingOrder(c).findIndex((x) => x.id === t.id)) : null };
  });
}
/* ---------- Create New Rule / Provision: full-view builder ----------
   Fields follow the Air rule editor (General, Description, Conditions). Layout, buttons, fields and resizing follow the
   full view in bulk.jsx (Create Appeal Packages): top bar with actions, a collapsible list of rules on the left, the editor
   in the middle and a resizable preview panel on the right. */
function DsBtn({ kind = "primary", size = "s", children, prefix, suffix, className = "", ...rest }) {
  return <button type="button" className={`dsbtn ${kind} ${size} ${className}`} {...rest}>{prefix}{children}{suffix}</button>;
}
let DSF_N = 0;
function DsField({ label, value, onChange, type = "text", options, disabled, wide, helper, error, rows = 3, placeholder, required }) {
  const id = useMemo(() => "dsf-" + ++DSF_N, []);
  const ch = (v) => onChange && onChange(v);
  let control;
  if (type === "area") control = <textarea id={id} rows={rows} value={value} placeholder={placeholder} disabled={disabled} onChange={(e) => ch(e.target.value)} />;
  else if (type === "select") control = <><select id={id} value={value} disabled={disabled} onChange={(e) => ch(e.target.value)}>{(options || []).map((o) => (Array.isArray(o) ? <option key={o[0]} value={o[0]}>{o[1]}</option> : <option key={o}>{o}</option>))}</select><ChevronDown size={18} className="dsf-ic" aria-hidden="true" /></>;
  else control = <input id={id} type={type === "date" ? "date" : "text"} value={value} placeholder={placeholder} disabled={disabled} onChange={(e) => ch(e.target.value)} />;
  return (
    <div className={"dsf" + (wide ? " wide" : "") + (error ? " err" : "") + (disabled ? " dis" : "")}>
      <label className="dsf-l" htmlFor={id}>{label}{required && <span className="dsf-req"> *</span>}</label>
      <div className={"dsf-box" + (type === "area" ? " area" : "")}>{control}</div>
      {(helper || error) && <span className="dsf-h">{error || helper}</span>}
    </div>
  );
}
function PbResizer({ label, value, min, max, onChange, side = "right" }) {
  const start = (ev) => {
    ev.preventDefault(); const x0 = ev.clientX, v0 = value;
    const move = (e) => onChange(Math.max(min, Math.min(max, v0 + (side === "right" ? 1 : -1) * (e.clientX - x0))));
    const up = () => { window.removeEventListener("mousemove", move); window.removeEventListener("mouseup", up); document.body.style.cursor = ""; };
    window.addEventListener("mousemove", move); window.addEventListener("mouseup", up); document.body.style.cursor = "col-resize";
  };
  const key = (e) => { if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); onChange(Math.max(min, Math.min(max, value + ((e.key === "ArrowRight") === (side === "right") ? 24 : -24)))); } };
  return <span className={"pbrs pbrs-" + side} role="separator" aria-orientation="vertical" aria-label={label} aria-valuenow={Math.round(value)} aria-valuemin={min} aria-valuemax={max} tabIndex={0} onMouseDown={start} onKeyDown={key} onDoubleClick={() => onChange(null)} title="Drag to resize. Double-click to reset." />;
}
const COND_FIELDS = { provisions: ["CPT code", "Plan", "Line of business", "Modifier", "Units on the visit", "Date of service", "Place of service"], other: ["Payer", "CPT code", "Modifier", "Place of service", "Diagnosis code", "Member ID", "Site"] };
const COND_OPS = ["is", "is not", "is any of", "is greater than", "is on or after"];
const CALC_KINDS = [["flat", "Flat rate per visit", "$ per visit"], ["carve2", "Work hardening carve-out", "$250 first 2 hours + $100 per added hour"], ["seq", "Medicare sequestration", "% of Medicare share"], ["base", "Base rate", "$"], ["cap", "Visit cap, lesser of", "$"], ["mppr", "Multiple procedure reduction (MPPR)", "% of PE"], ["units", "Unit maximum per visit", "units"], ["carve", "Carve-out rate", "$ per service"], ["mod", "Modifier reduction", "% paid"], ["esc", "Annual escalator", "% per year"], ["appeal", "Appeal window", "days"]];
const RULE_ACTIONS = ["Substitute CPT codes", "Override place of service code", "Fill in blank procedure descriptions", "Replace member ID prefix", "Substitute modifier on all procedures"];
/* New provisions start from Scenario 1 of "[ATI] Pricing Engine Designs": Flat Price per Visit Contract.
   $110 per visit; a claim with 97110 x2, 97112 x1 and 97140 x1 billed at $40 per unit ($160) is expected to pay $110. */
const newRule = (type, n, empty) => {
  const prov = type === "provisions" && !empty;
  return {
    id: "nr" + Date.now() + n, type, on: true, match: "ALL",
    title: prov ? "Flat visit rate ($110.00)" : "", priority: prov ? "0" : "", scope: prov ? "granite" : "",
    reason: prov ? "Section 4.1 of the Granite agreement pays each visit a flat $110, whatever codes or units are billed." : "",
    explain: prov ? "Expected allowed is $110.00 per visit. Example: 97110 x2, 97112 x1 and 97140 x1 billed at $40.00 per unit ($160.00) is expected to pay $110.00." : "",
    conds: prov ? [{ field: "Plan", op: "is", value: "Granite PPO" }, { field: "CPT code", op: "is any of", value: "97110, 97112, 97140" }] : [{ field: "", op: "", value: "" }],
    calc: { kind: type === "provisions" ? "flat" : RULE_ACTIONS[0], value: prov ? "110" : "" }, start: "", end: "",
  };
};
const ruleErrors = (r) => [!r.reason.trim() && "Reason For Rule: Reason for rule is required", !r.explain.trim() && "Explanation Of Rule: Explanation of rule is required", r.type === "provisions" && !r.scope && "Scope: Choose the contract this provision belongs to"].filter(Boolean);
function ruleSentence(r, contracts) {
  const c = contracts.find((x) => x.id === r.scope);
  const conds = r.conds.filter((x) => x.field && x.op);
  const when = conds.length ? conds.map((x) => `${x.field.split(" ").map((w) => (w === w.toUpperCase() ? w : w.toLowerCase())).join(" ")} ${x.op} ${x.value || "…"}`).join(r.match === "ALL" ? " and " : " or ") : "every claim line" + (c ? ` on ${c.masterPayer}` : "");
  const k = CALC_KINDS.find((x) => x[0] === r.calc.kind), v = r.calc.value || "…";
  const then = r.type !== "provisions" ? r.calc.kind : { seq: `Reduce Medicare's payment by ${v}% of its 80% share`, carve2: "Add $250 for the first 2 hours (97545) and $100 for each added hour (97546), on top of the visit rate", flat: `Pay a flat $${isNaN(Number(v)) ? v : Number(v).toFixed(2)} per visit, whatever codes or units are billed`, base: `Pay the contracted base rate of $${isNaN(Number(v)) ? v : Number(v).toFixed(2)} per unit, up to billed charges`, cap: `Cap the visit at the lesser of the fee schedule total or $${v}`, mppr: `Cut ${v}% of the practice-expense portion of secondary units`, units: `Pay at most ${v} units per visit`, carve: `Pay $${v} per service on top of the visit rate`, mod: `Pay ${v}% of the contracted rate`, esc: `Increase the contracted rate by ${v}% each year`, appeal: `Set the appeal deadline to ${v} days after the remittance date` }[r.calc.kind];
  return { when: when.charAt(0).toUpperCase() + when.slice(1), then, kindLabel: k ? k[1] : r.calc.kind };
}
/* ---------- Dry run for a provision (Test tab). Scope, claim picker, run, then results per claim (Air dry run pattern).
   Test claims: the Notion Scenario 1 claim (97110 x2, 97112, 97140 at $40 a unit) and a few variations, plus real demo claims for that contract. ---------- */
function testClaimsFor(c) {
  if (!c) return [];
  const p = (c.plans || [])[0] || {};
  const mk = (id, patient, dos, plan, lob, spec, per) => ({ id, patient, dos, plan, group: lob, cq: false, lines: spec.map(([cpt, units]) => ({ cpt, units, billed: r2((per || CHARGE[cpt] || 60) * units) })) });
  const base = 27034500 + (c.number || "").split("-").pop() * 1;
  const test = [
    mk("CLM-" + (base + 1), "Test patient A", "2026-11-12", p.plan, p.payerGroup, [["97110", 2], ["97112", 1], ["97140", 1]], 40),
    mk("CLM-" + (base + 2), "Test patient B", "2026-11-14", p.plan, p.payerGroup, [["97530", 2], ["97110", 2], ["97140", 1], ["97010", 1]]),
    mk("CLM-" + (base + 3), "Test patient C", "2026-11-18", "Other payer PPO", "Commercial", [["97110", 1], ["97140", 1]]),
    mk("CLM-" + (base + 4), "Test patient D", "2026-11-20", p.plan, p.payerGroup, [["97750", 1], ["97545", 1], ["97546", 2], ["97110", 1]]),
  ];
  const real = CLAIMS.filter((d) => d.contractId === c.id).slice(0, 12).map((d) => ({ ...d, patient: d.patient }));
  return [...test, ...real];
}
function condActual(field, d) {
  const codes = [...new Set(d.lines.map((l) => l.cpt))];
  return { "CPT code": codes.join(", "), Plan: d.plan || "None", "Line of business": d.group || "None", Modifier: d.cq ? "CQ" : "None", "Units on the visit": String(d.lines.reduce((s2, l) => s2 + l.units, 0)), "Date of service": d.dos, "Place of service": "Office (11)" }[field] || "None";
}
function condMet(x, d) {
  const act = condActual(x.field, d), vals = String(x.value || "").split(/,\s*/).map((v) => v.trim().toLowerCase()).filter(Boolean);
  const list = act.toLowerCase().split(/,\s*/);
  if (x.field === "CPT code") {
    if (x.op === "is not") return !vals.some((v) => list.includes(v));
    return vals.some((v) => list.includes(v));
  }
  if (x.op === "is greater than") return Number(act) > Number(x.value);
  if (x.op === "is on or after") return act >= x.value;
  if (x.op === "is not") return !vals.includes(act.toLowerCase());
  return vals.includes(act.toLowerCase());
}
function lineRate(c, d, cpt) {
  const rows = (c.rows || []).filter((r) => r.cpt === cpt || r.cpt === "All PT codes");
  const row = rows.find((r) => r.plan === d.plan) || rows[0];
  if (row && row.method === "per_visit" && row.cpt === cpt && row.flat != null) return row.flat;
  if (row && row.method !== "per_visit") { const a = calcUnit(row, c, d.dos, {}, false).amount; if (a != null) return a; }
  const rv = RVUS.find((x) => x.cpt === cpt);
  return rv ? rv.amount : null;
}
function dryRunOne(r, c, d) {
  const conds = r.conds.filter((x) => x.field && x.op);
  const checks = conds.map((x) => ({ x, ok: condMet(x, d), actual: condActual(x.field, d) }));
  const met = checks.length ? (r.match === "ALL" ? checks.every((k) => k.ok) : checks.some((k) => k.ok)) : true;
  const billed = r2(d.lines.reduce((s2, l) => s2 + l.billed, 0));
  const flatRow = (c.rows || []).find((x) => x.method === "per_visit" && x.plan === d.plan && (!x.cpt || x.cpt === "All PT codes" || x.cpt === "n/a"));
  const units = d.lines.flatMap((l) => Array.from({ length: l.units }, () => ({ cpt: l.cpt, rate: lineRate(c, d, l.cpt) || 0 })));
  const before = flatRow ? flatRow.flat : r2(units.reduce((s2, u) => s2 + u.rate, 0));
  const v = Number(r.calc.value) || 0, k = r.calc.kind;
  let after = before, how = "";
  if (met) {
    if (k === "flat") { after = v; how = `Paid once for the visit at $${v.toFixed(2)}, whatever codes or units were billed.`; }
    else if (k === "base") { const codes = (conds.find((x) => x.field === "CPT code") || {}).value; const set = codes ? codes.split(/,\s*/) : null; after = r2(d.lines.reduce((s2, l) => s2 + (!set || set.includes(l.cpt) ? Math.min(l.billed, v * l.units) : (lineRate(c, d, l.cpt) || 0) * l.units), 0)); how = `Matching lines paid $${v.toFixed(2)} a unit, up to their billed charges.`; }
    else if (k === "cap") { after = Math.min(before, v); how = before > v ? `The visit total of ${fmt(before)} is over the cap, so it pays $${v.toFixed(2)}.` : `The visit total of ${fmt(before)} is under the cap, so it pays the fee schedule.`; }
    else if (k === "units") { const keep = [...units].sort((a, b) => b.rate - a.rate).slice(0, v || 4); after = r2(keep.reduce((s2, u) => s2 + u.rate, 0)); how = units.length > (v || 4) ? `${units.length} units billed. The ${v || 4} highest-paying units are paid and the rest are denied.` : `${units.length} units billed, within the limit.`; }
    else if (k === "mppr") { const pe = (cpt) => (RVUS.find((x) => x.cpt === cpt) || { pe: 0, share: 0 }); const sorted = [...units].sort((a, b) => pe(b.cpt).pe - pe(a.cpt).pe); after = r2(sorted.reduce((s2, u, i) => s2 + (i === 0 || u.cpt === "97010" ? u.rate : u.rate - ((v || 50) / 100) * pe(u.cpt).share * u.rate), 0)); how = `The unit with the highest PE RVU (${sorted[0] ? sorted[0].cpt : ""}) is paid in full. The practice-expense part of each other unit is cut ${v || 50}%.`; }
    else if (k === "carve") { const codes = ((conds.find((x) => x.field === "CPT code") || {}).value || "97750").split(/,\s*/); const n = d.lines.filter((l) => codes.includes(l.cpt)).reduce((s2, l) => s2 + l.units, 0); after = r2(before + v * n); how = n ? `${n} carved-out ${n === 1 ? "unit" : "units"} paid at $${v.toFixed(2)} on top of the visit.` : "No carved-out codes on this claim."; }
    else if (k === "mod") { after = d.cq ? r2((before * (v || 85)) / 100) : before; how = d.cq ? `Lines carry modifier CQ, so they pay ${v || 85}%.` : "No CQ modifier on this claim."; }
    else if (k === "esc") { after = r2(before * (1 + (v || 0) / 100)); how = `The contracted rate goes up ${v}% for this date of service.`; }
    else if (k === "appeal") { how = `The appeal deadline is ${v} days after the remittance date. The expected amount does not change.`; }
  }
  return { d, checks, met, billed, before, after, how };
}
/* "All provisions" dry run: every provision on the contract runs in priority order, each starting from the amount the
   previous one left. Existing provisions are read from their wording; the one being built uses its own fields. */
function termAsRule(t, c, i) {
  const x = `${t.summary} ${t.when || ""} ${t.then || ""}`, k = provTypeOf(t);
  const money = Number((x.match(/\$(\d+(?:\.\d+)?)/) || [])[1] || 0), pct = Number((x.match(/(\d+(?:\.\d+)?)%/) || [])[1] || 0), days = Number((x.match(/(\d+) days/) || [])[1] || 0);
  const plans = (c.plans || []).map((p) => p.plan).join(", ");
  const conds = [{ field: "Plan", op: "is any of", value: plans }];
  let calc = { kind: "appeal", value: days };
  if (k === "seq") calc = { kind: "seq", value: 2 };
  else if (k === "mppr") calc = { kind: "mppr", value: 50 };
  else if (k === "units") calc = { kind: "units", value: Number((x.match(/(\d+) (?:highest|units|eligible)/) || [])[1] || 4) };
  else if (k === "cap") calc = /lower|whichever|cap/i.test(x) ? { kind: "cap", value: money } : { kind: "flat", value: money };
  else if (k === "carve") { if (/97545|97546/.test(x)) { calc = { kind: "carve2", value: 0 }; conds.push({ field: "CPT code", op: "is any of", value: "97545, 97546" }); } else { calc = { kind: "carve", value: money }; conds.push({ field: "CPT code", op: "is any of", value: "97750" }); } }
  else if (k === "mod") calc = { kind: "mod", value: pct || c.ptaPct || 85 };
  else if (k === "esc") calc = { kind: "esc", value: pct || c.escalatorPct || 0 };
  if (t.calcSpec) return { title: provName(t, c), priority: String(t.priority != null ? t.priority : i), match: t.calcSpec.match || "ALL", conds: [conds[0], ...t.calcSpec.conds], calc: t.calcSpec.calc, existing: true, start: t.start || "", end: t.end || "", tid: t.id };
  return { title: provName(t, c), priority: String(t.priority != null ? t.priority : i), match: "ALL", conds, calc, existing: true, start: t.start || "", end: t.end || "", tid: t.id };
}
function applyStep(st, r, d) {
  const v = Number(r.calc.value) || 0, k = r.calc.kind, amt = (s) => r2((s.visit != null ? s.visit : s.units.reduce((a, u) => a + u.rate, 0) * (s.cap != null ? 1 : 1)) + s.extra);
  const s = { ...st, units: st.units.map((u) => ({ ...u })) };
  let how = "";
  if (k === "flat") { s.visit = v; how = `Paid once for the visit at $${v.toFixed(2)}.`; }
  else if (k === "base") { const codes = ((r.conds.find((x) => x.field === "CPT code") || {}).value || "").split(/,\s*/).filter(Boolean); s.units.forEach((u) => { if (!codes.length || codes.includes(u.cpt)) u.rate = Math.min(v, u.billed); }); how = `Matching units paid $${v.toFixed(2)}, up to billed.`; }
  else if (k === "cap") { const sum = r2(s.units.reduce((a, u) => a + u.rate, 0)); if (sum > v) { s.visit = v; how = `Visit total ${fmt(sum)} is over the cap, so it pays $${v.toFixed(2)}.`; } else how = `Visit total ${fmt(sum)} is under the cap.`; }
  else if (k === "units") { const n = v || 4; if (s.units.length > n) { s.units = [...s.units].sort((a, b) => b.rate - a.rate).slice(0, n); how = `${st.units.length} units billed. The ${n} highest-paying are kept.`; } else how = `${s.units.length} units, within the limit.`; }
  else if (k === "mppr") { const pe = (cpt) => RVUS.find((x) => x.cpt === cpt) || { pe: 0, share: 0 }; const order = s.units.map((u, i) => i).sort((a, b) => pe(s.units[b].cpt).pe - pe(s.units[a].cpt).pe); order.forEach((ix, j) => { const u = s.units[ix]; if (j > 0 && u.cpt !== "97010") u.rate = r2(u.rate - ((v || 50) / 100) * pe(u.cpt).share * u.rate); }); how = s.units.length > 1 ? `Highest PE RVU unit (${s.units[order[0]].cpt}) paid in full; others cut ${v || 50}% of PE.` : "Only one unit, so nothing is reduced."; }
  else if (k === "carve") { const codes = ((r.conds.find((x) => x.field === "CPT code") || {}).value || "97750").split(/,\s*/); const n = d.lines.filter((l) => codes.includes(l.cpt)).reduce((a, l) => a + l.units, 0); s.extra += v * n; how = n ? `${n} carved-out ${n === 1 ? "unit" : "units"} added at $${v.toFixed(2)}.` : "No carved-out codes."; }
  else if (k === "carve2") { const n45 = d.lines.filter((l) => l.cpt === "97545").reduce((a, l) => a + l.units, 0), n46 = d.lines.filter((l) => l.cpt === "97546").reduce((a, l) => a + l.units, 0); s.extra += 250 * n45 + 100 * n46; how = n45 + n46 ? `Work hardening added: ${n45} × $250 and ${n46} × $100.` : "No work hardening codes."; }
  else if (k === "mod") { if (d.cq) { s.units.forEach((u) => (u.rate = r2((u.rate * v) / 100))); if (s.visit != null) s.visit = r2((s.visit * v) / 100); how = `CQ lines pay ${v}%.`; } else how = "No CQ modifier."; }
  else if (k === "esc") { s.units.forEach((u) => (u.rate = r2(u.rate * (1 + v / 100)))); if (s.visit != null) s.visit = r2(s.visit * (1 + v / 100)); how = `Rates up ${v}%.`; }
  else if (k === "seq") { const f = 1 - 0.8 * (v || 2) / 100; s.units.forEach((u) => (u.rate = r2(u.rate * f))); if (s.visit != null) s.visit = r2(s.visit * f); s.extra = r2(s.extra * f); how = `Medicare's 80% share cut ${v || 2}% (1.6% of allowed).`; }
  else if (k === "appeal") { how = `Appeal deadline set to ${v} days after the remittance. No change to the amount.`; }
  return { s, before: amt(st), after: amt(s), how };
}
function dryRunAll(rule, c, d) {
  const existing = allProvTerms([c]).map(({ t, i }) => termAsRule(t, c, i)).concat((c.terms || []).filter((t) => t.category === "Appeals").map((t) => ({ ...termAsRule(t, c, 9), priority: "9" })));
  const mine = { ...rule, title: rule.title || "Untitled provision", priority: rule.priority === "" ? "99" : rule.priority, isNew: true };
  const all = [...existing, mine].map((r, i) => ({ r, i })).sort((a, b) => Number(a.r.priority) - Number(b.r.priority) || (a.r.isNew ? 1 : 0) - (b.r.isNew ? 1 : 0) || a.i - b.i).map((x) => x.r);
  const units = d.lines.flatMap((l) => Array.from({ length: l.units }, () => ({ cpt: l.cpt, rate: lineRate(c, d, l.cpt) || 0, billed: l.billed / l.units })));
  let st = { units, visit: null, extra: 0 };
  const start = r2(units.reduce((a, u) => a + u.rate, 0));
  const steps = all.map((r) => {
    const conds = r.conds.filter((x) => x.field && x.op);
    const checks = conds.map((x) => ({ x, ok: condMet(x, d), actual: condActual(x.field, d) }));
    const met = !checks.length || (r.match === "ALL" ? checks.every((k) => k.ok) : checks.some((k) => k.ok));
    if (!met) return { r, met, checks, before: null, after: null, how: "" };
    const out = applyStep(st, r, d); st = out.s;
    return { r, met, checks, before: out.before, after: out.after, how: out.how };
  });
  const last = [...steps].reverse().find((x) => x.met);
  return { d, steps, start, final: last ? last.after : start, billed: r2(d.lines.reduce((a, l) => a + l.billed, 0)), any: steps.some((x) => x.met) };
}
function ChainResults({ runs, noun }) {
  const [ci, setCi] = useState(0);
  const [open, setOpen] = useState(null);
  const run = runs[Math.min(ci, runs.length - 1)];
  const openKey = open == null ? run.steps.findIndex((x) => x.r.isNew) : open;
  const delta = (x) => { const d = r2(x.after - x.before); return d === 0 ? "No change to the amount" : (d > 0 ? "+" : "−") + fmt(Math.abs(d)); };
  return (
    <div className="dr-res">
      <div className="dr-sum"><span className="b">{runs.filter((x) => x.any).length} of {runs.length} claims triggered at least one provision</span></div>
      <div className="cr-tabs" role="tablist" aria-label="Claims">
        {runs.map((x, i) => (
          <button key={x.d.id} type="button" role="tab" aria-selected={i === ci} className={"cr-tab" + (i === ci ? " on" : "")} onClick={() => { setCi(i); setOpen(null); }}>
            <span className={"cr-dot" + (x.any ? " ok" : "")} aria-hidden="true" /><span className="cr-id">{x.d.id.replace("CLM-", "")}</span><span className="cr-pt">{x.d.patient.replace("Test patient ", "Patient ")}</span>
          </button>
        ))}
      </div>
      <div className="cr-res">
        <div className="cr-meta">{run.d.plan} · {ctDate(run.d.dos)} · {run.d.lines.map((l) => l.cpt + (l.units > 1 ? " ×" + l.units : "")).join(", ")}</div>
        <div className="cr-total"><div><div className="cr-k">Expected allowed</div><div className="cr-big">{fmt(run.final)}</div></div><div className="cr-billed"><div className="cr-k">Billed</div><div>{fmt(run.billed)}</div></div></div>
      </div>
      <ol className="tl" aria-label="Provisions in run order">
        <li className="tl-row tl-start"><span className="tl-node" aria-hidden="true" /><div className="tl-main"><div className="tl-h"><span className="tl-name muted">Starting amount</span><span className="tl-amt">{fmt(run.start)}</span><span className="tl-pad" aria-hidden="true" /></div></div></li>
        {run.steps.map((x, i) => {
          const isOpen = openKey === i;
          return (
            <li key={i} className={"tl-row" + (x.met ? " on" : " skip") + (x.r.isNew ? " new" : "") + (isOpen ? " open" : "")}>
              <span className="tl-node" aria-hidden="true">{x.r.priority === "99" ? "" : x.r.priority}</span>
              <div className="tl-main">
                <button type="button" className="tl-h" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}>
                  <span className="tl-name"><span className="ellip">{x.r.title}</span>{x.r.isNew && <span className="ch-tag">This {noun}</span>}</span>
                  <span className="tl-amt">{x.met ? fmt(x.after) : ""}</span>
                  <ChevronDown size={16} className={"ch-car" + (isOpen ? " up" : "")} />
                </button>
                <div className="tl-sub">{x.met ? <><span className="tl-st ok">Triggered</span><span className="muted">{delta(x)}</span></> : <><span className="tl-st">Skipped</span><span className="muted">Conditions not met</span></>}</div>
                {isOpen && (
                  <div className="tl-d">
                    <div className="dr-conds">{x.checks.length ? x.checks.map((k, j) => (
                      <div key={j} className="dr-cond"><span className={"dr-pill " + (k.ok ? "ok" : "no")}>{k.ok ? <CheckCircle2 size={13} /> : <X size={13} />}<span>{k.x.field}</span><span className="dr-op">{k.x.op}</span><span className="ellip ch-v">{k.x.value || "…"}</span></span><span className="muted small">Actual: {k.actual}</span></div>
                    )) : <span className="muted small">No conditions.</span>}</div>
                    {x.met && x.how && <div className="tl-how">{x.how}</div>}
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function ClaimPicker({ options, value, onChange }) {
  const [open, setOpen] = useState(false), [q, setQ] = useState("");
  const ref = usePop(open, () => setOpen(false));
  const list = options.filter((o) => !q || `${o.id} ${o.patient}`.toLowerCase().includes(q.toLowerCase()));
  const tog = (id) => onChange(value.includes(id) ? value.filter((x) => x !== id) : [...value, id]);
  return (
    <div className="dsf wide cp" ref={ref}>
      <label className="dsf-l">Select Claim IDs</label>
      <div className={"dsf-box cp-box" + (open ? " on" : "")} onClick={() => setOpen(true)}>
        <span className="cp-chips">{value.map((id) => <span key={id} className="cp-chip">{id}<button type="button" aria-label={"Remove " + id} onClick={(e) => { e.stopPropagation(); tog(id); }}><X size={12} /></button></span>)}
          <input value={q} placeholder={value.length ? "" : "Search Claim ID"} aria-label="Search Claim ID" onChange={(e) => { setQ(e.target.value); setOpen(true); }} onFocus={() => setOpen(true)} /></span>
        <ChevronDown size={16} className="dsf-ic" />
      </div>
      {open && (
        <div className="cp-menu" role="listbox" aria-multiselectable="true">
          {list.map((o) => <label key={o.id} className={"cp-opt" + (value.includes(o.id) ? " on" : "")}><input type="checkbox" checked={value.includes(o.id)} onChange={() => tog(o.id)} /><span><span className="b">{o.id}</span><span className="muted small">{o.patient} · {ctDate(o.dos)}</span></span></label>)}
          {!list.length && <div className="muted small pad">No claims match.</div>}
        </div>
      )}
    </div>
  );
}
function DryRunPanel({ rule, contract, isProv, noun }) {
  const opts = useMemo(() => testClaimsFor(contract), [contract && contract.id]);
  const [scope, setScope] = useState("one");
  const [sel, setSel] = useState(() => opts.slice(0, 1).map((o) => o.id).concat(opts[2] ? [opts[2].id] : []));
  const [res, setRes] = useState(null), [busy, setBusy] = useState(false), [ranSig, setRanSig] = useState("");
  const sig = JSON.stringify([rule.conds, rule.calc, rule.match, scope, sel]);
  useEffect(() => { setSel(opts.slice(0, 1).map((o) => o.id).concat(opts[2] ? [opts[2].id] : [])); setRes(null); }, [contract && contract.id]); // eslint-disable-line
  if (!isProv) return <p className="muted">Dry runs for billing rules are not part of this demo.</p>;
  if (!contract) return <p className="muted">Choose a contract in Scope to run this provision on claims.</p>;
  const run = () => { setBusy(true); setTimeout(() => { const ds = sel.map((id) => opts.find((o) => o.id === id)).filter(Boolean); setRes(scope === "all" ? { all: true, runs: ds.map((d) => dryRunAll(rule, contract, d)) } : ds.map((d) => dryRunOne(rule, contract, d))); setRanSig(sig); setBusy(false); }, 700); };
  return (
    <div className="dr">
      <div className="bd-tl dr-scope" role="tablist" aria-label="Dry run scope">{[["one", `This ${noun}`], ["all", "All provisions"]].map(([k, l]) => <button key={k} type="button" role="tab" aria-selected={scope === k} className={"bd-t" + (scope === k ? " on" : "")} onClick={() => setScope(k)}>{l}</button>)}</div>
      <p className="dr-p">{scope === "one" ? `Test this ${noun} on its own. You'll see which conditions matched, what it did, and how the expected allowed changed on each claim.` : "Test every active rule of this rule type against the entity, in the order the rule engine would run them."}</p>
      <ClaimPicker options={opts} value={sel} onChange={setSel} />
      <DsBtn kind="primary" className="dr-run" disabled={!sel.length || busy} prefix={busy ? <Loader2 size={14} className="spin" /> : <Play size={14} />} onClick={run}>{busy ? "Running" : res ? "Run dry run again" : "Run dry run"}</DsBtn>
      {res && ranSig !== sig && <div className="dr-stale"><Info size={14} />The {noun} or the selection changed since this run.</div>}
      {res && res.all && <ChainResults key={ranSig} runs={res.runs} noun={noun} />}
      {res && !res.all && (
        <div className="dr-res">
          <div className="dr-sum"><span className="b">{res.filter((x) => x.met).length} of {res.length} claims matched</span></div>
          {res.map((x) => (
            <section key={x.d.id} className="dr-card">
              <div className="dr-ch"><span className="b">{x.d.id}</span><span className="muted small">{x.d.patient} · {ctDate(x.d.dos)} · {x.d.plan}</span><span className="grow" /><span className={"dr-st " + (x.met ? "ok" : "no")}>{x.met ? <CheckCircle2 size={14} /> : <X size={14} />}{x.met ? "Satisfied" : "Not satisfied"}</span></div>
              <div className="dr-k">Conditions: {rule.match}</div>
              <div className="dr-conds">{x.checks.length ? x.checks.map((k, i) => (
                <div key={i} className="dr-cond"><span className={"dr-pill " + (k.ok ? "ok" : "no")}>{k.ok ? <CheckCircle2 size={13} /> : <X size={13} />}<span>{k.x.field}</span><span className="dr-op">{k.x.op}</span><span>{k.x.value || "…"}</span></span><span className="muted small">Actual: {k.actual}</span></div>
              )) : <span className="muted small">No conditions, so it applies to every claim on this contract.</span>}</div>
              <div className="dr-k">Changes</div>
              {x.met && rule.calc.kind !== "appeal" ? (
                <div className="dr-chg">
                  <div className="dr-amt"><span className="muted">Billed</span><span>{fmt(x.billed)}</span><ArrowRight size={14} /><span className="muted">Expected allowed</span><span className="b">{fmt(x.after)}</span></div>
                  {x.after !== x.before && <div className="muted small">Before this {noun}: {fmt(x.before)}</div>}
                  <div className="muted small">{x.how}</div>
                </div>
              ) : <div className="dr-none">{x.met ? x.how : `This ${noun} did not change this claim.`}</div>}
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------- Provision dry run on an EOB (Dec 18 spec: "Dry run setup on EOB (instead of CMS 1500), and show side by side
   w/ excel output. Can choose a sample EOB. Can choose existing claim." and "Show Excel output").
   In the meeting: test a provision, pull in a remittance, show the EOB (charges, payments, adjustments) on the left and an
   Excel-style calculation sheet on the right. Sample EOBs follow the six Notion scenarios; their paid amounts are illustrative. ---------- */
const EOB_CHARGE = { "97110": 85, "97112": 90, "97140": 110, "97530": 95, "97010": 25, "97161": 210, "97750": 400, "97545": 300, "97546": 120 };
const SAMPLE_EOB_SPEC = {
  granite: { n: 1, lines: [["97110", 2], ["97112", 1], ["97140", 1]], per: 40, paid: 100, note: "Scenario 1 test claim at $40 a unit" },
  bayview: { n: 2, lines: [["97110", 2], ["97112", 1], ["97140", 1], ["97010", 1]], paid: 120, note: "Scenario 2 claim" },
  pioneer: { n: 3, lines: [["97110", 2], ["97530", 2], ["97140", 1], ["97010", 1]], paid: 248.4, note: "Scenario 3 claim" },
  lakeshore: { n: 4, lines: [["97110", 2], ["97530", 1], ["97140", 1], ["97750", 1], ["97545", 1], ["97546", 2]], paid: 815, note: "Scenario 4 claim with FCE and work hardening" },
  meridian: { n: 5, lines: [["97110", 2], ["97530", 2], ["97140", 1], ["97010", 1]], paid: 283.7, note: "Scenario 5 claim" },
  pioneerPta: { n: 7, cid: "pioneer", cq: true, lines: [["97110", 2], ["97140", 1]], paid: 120, note: "PTA visit with modifier CQ" },
  coastal: { n: 6, lines: [["97110", 2], ["97530", 2], ["97140", 1], ["97010", 1], ["97112", 1]], paid: 232.62, note: "Scenario 6 claim" },
};
function allocate(total, weights) {
  const sum = weights.reduce((a, b) => a + b, 0) || 1; const out = weights.map((w) => Math.floor((total * w / sum) * 100) / 100);
  let rest = r2(total - out.reduce((a, b) => a + b, 0)); for (let i = 0; rest > 0.0001 && i < out.length; i++) { out[i] = r2(out[i] + 0.01); rest = r2(rest - 0.01); }
  return out;
}
function splitAdj(l, cq, pct) {
  if (!cq) return [{ code: "CO-45", label: "Charge exceeds fee schedule", amt: r2(Math.max(0, l.billed - l.paid)) }];
  const rate = r2(l.paid / ((pct || 85) / 100)), red = r2(rate - l.paid);
  return [{ code: "CO-45", label: "Charge exceeds fee schedule", amt: r2(Math.max(0, l.billed - rate)) }, { code: "CQ", label: `PT/OTA assistant reduction (${100 - (pct || 85)}%)`, amt: red }];
}
const ptaPctOf = (c) => { const t = (c.terms || []).find((x) => (x.calcSpec ? x.calcSpec.calc.kind === "mod" : /\bCQ\b|PTA|OTA/.test(x.summary || ""))); const m = t && (t.calcSpec ? t.calcSpec.calc.value : (String(t.summary).match(/(\d+)%/) || [])[1]); return Number(m) || 85; };
function eobFromSpec(c, spec, id) {
  const p = (c.plans || [])[0] || {};
  const lines = spec.lines.map(([cpt, units]) => ({ cpt, units, billed: r2((spec.per || EOB_CHARGE[cpt] || 60) * units) }));
  const paid = allocate(spec.paid, lines.map((l) => (l.cpt === "97010" ? 0 : l.billed)));
  lines.forEach((l, i) => { l.paid = paid[i]; l.allowed = paid[i]; l.adj = splitAdj(l, spec.cq, ptaPctOf(c)); l.pr = 0; });
  return { id, kind: "sample", title: `Sample ${spec.n}`, note: spec.note, payer: c.masterPayer, plan: p.plan, group: p.payerGroup, patient: "Sample patient", member: "SMP" + (100000 + spec.n * 7311), dos: "2026-11-12", remitDate: "2026-12-02", check: "EFT " + (88120000 + spec.n * 417), claimNo: "26" + (3300000 + spec.n * 1931), lines, cq: !!spec.cq };
}
function eobFromClaim(c, d) {
  return { id: d.id, kind: "claim", title: d.id, note: `Existing claim, remittance ${d.remitId}`, payer: c.masterPayer, plan: d.plan, group: d.group, patient: d.name || d.patient, member: d.pid, dos: d.dos, remitDate: d.remitDate, check: d.remitId, claimNo: d.id.replace("CLM-", ""), cq: d.cq,
    lines: d.lines.map((l) => ({ cpt: l.cpt, units: l.units, billed: l.billed, paid: l.paid, allowed: l.paid, pr: 0, adj: [{ code: "CO-45", label: "Charge exceeds fee schedule", amt: r2(l.billed - l.paid) }] })) };
}
function eobOptionsFor(c, source) {
  if (!c) return [];
  if (source === "claim") return CLAIMS.filter((d) => d.contractId === c.id).slice(0, 25).map((d) => eobFromClaim(c, d));
  const mine = (k, sp) => k === c.id || sp.cid === c.id;
  const own = Object.entries(SAMPLE_EOB_SPEC).filter(([k, sp]) => mine(k, sp));
  if (own.length) return own.map(([k, sp]) => ({ ...eobFromSpec(c, sp, "eob-" + c.id + "-" + k), own: true }));
  return Object.entries(SAMPLE_EOB_SPEC).sort(([, a], [, b]) => a.n - b.n).map(([k, sp]) => repriceEob({ ...eobFromSpec(c, sp, "eob-" + c.id + "-" + k), own: false }, c));
}
/* A sample built for another contract is paid at this contract's current provisions, so the dry run shows only what the provision being tested changes */
function repriceEob(eob, c) {
  const rules = allProvTerms([c]).map(({ t, i }) => termAsRule(t, c, i)).sort((a, b) => Number(a.priority) - Number(b.priority));
  const res = chainForSheet(rules, c, { ...eob, lines: eob.lines.map((l) => ({ ...l, paid: 0 })) });
  const paid = res.finalLines.some((x) => x == null) ? allocate(res.final, eob.lines.map((l) => l.billed)) : res.finalLines;
  return { ...eob, repriced: true, lines: eob.lines.map((l, i) => { const p = r2(Math.max(0, paid[i] || 0)); return { ...l, paid: p, allowed: p, adj: splitAdj({ ...l, paid: p }, eob.cq, ptaPctOf(c)) }; }) };
}
/* the same chain as the "All provisions" test, keeping the amount of every line after every step for the sheet */
function chainForSheet(rules, c, eob) {
  const d = { plan: eob.plan, group: eob.group, cq: eob.cq, dos: eob.dos, lines: eob.lines };
  const flatRow = (c.rows || []).find((x) => x.method === "per_visit" && x.plan === d.plan && (!x.cpt || x.cpt === "All PT codes" || x.cpt === "n/a"));
  let uid = 0;
  const units = d.lines.flatMap((l, li) => Array.from({ length: l.units }, () => ({ uid: uid++, li, cpt: l.cpt, rate: lineRate(c, d, l.cpt) || 0, billed: l.billed / l.units })));
  const onlyCarve = carveOnly(rules, c, d);
  let st = { units, visit: onlyCarve ? 0 : flatRow ? flatRow.flat : null, extra: 0 };
  const lineAmts = (s) => d.lines.map((_, li) => (s.visit != null ? null : r2(s.units.filter((u) => u.li === li).reduce((a, u) => a + u.rate, 0))));
  const total = (s) => r2((s.visit != null ? s.visit : s.units.reduce((a, u) => a + u.rate, 0)) + s.extra);
  const start = { lines: lineAmts(st), total: total(st), visit: st.visit };
  const steps = rules.map((r) => {
    const conds = r.conds.filter((x) => x.field && x.op);
    const checks = conds.map((x) => ({ x, ok: condMet(x, d), actual: condActual(x.field, d) }));
    const met = !checks.length || (r.match === "ALL" ? checks.every((k) => k.ok) : checks.some((k) => k.ok));
    const inDates = (!r.start || d.dos >= r.start) && (!r.end || d.dos <= r.end);
    if (met && !inDates) return { r, met: false, checks, why: `Not in effect on ${ctDate(d.dos)} (effective ${r.start ? ctDate(r.start) : "contract start"} to ${r.end ? ctDate(r.end) : "contract end"})` };
    if (met && onlyCarve && r.calc.kind === "flat") return { r, met: false, checks, why: NO_VISIT_WHY };
    if (!met) return { r, met, checks };
    const prevSt = st; const out = applyStep(st, r, d); st = out.s;
    return { r, met, checks, how: out.how, lines: lineAmts(st), total: total(st), extra: st.extra, visit: st.visit, before: total(prevSt), ub: prevSt.units.map((u) => ({ ...u })), ua: st.units.map((u) => ({ ...u })) };
  });
  const last = [...steps].reverse().find((x) => x.met) || start;
  const paid = r2(d.lines.reduce((a, l) => a + l.paid, 0)), billed = r2(d.lines.reduce((a, l) => a + l.billed, 0));
  return { d, steps, start, startUnits: units.map((u) => ({ ...u })), final: last.total, finalLines: last.lines || start.lines, paid, billed, variance: r2(last.total - paid) };
}
function orderedRules(rule, c, scope) {
  const mine = { ...rule, title: rule.title || "Untitled provision", priority: rule.priority === "" ? "99" : rule.priority, isNew: true };
  if (scope !== "all") return [mine];
  const existing = allProvTerms([c]).filter(({ t }) => t.id !== rule.editTid).map(({ t, i }) => termAsRule(t, c, i));
  return [...existing, mine].map((r, i) => ({ r, i })).sort((a, b) => Number(a.r.priority) - Number(b.r.priority) || (a.r.isNew ? 1 : 0) - (b.r.isNew ? 1 : 0) || a.i - b.i).map((x) => x.r);
}
const COLS_AZ = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
/* Calculation sheet columns. Only provisions that ran and change the amount get a column; the last one is the expected
   allowed, so there is no separate repeat of it. Skipped provisions are named in the formula bar of Expected allowed. */
/* "Show our work": plain sentences for each step of the dry run, and the ranking used by unit limits and MPPR */
function rankOf(step) {
  if (!step || !step.ub) return null;
  const k = step.r.calc.kind;
  if (k === "units") {
    const n = Number(step.r.calc.value) || 4;
    const order = step.ub.map((u, i) => ({ ...u, i })).sort((a, b) => b.rate - a.rate);
    return { kind: "units", n, rows: order.map((u, j) => ({ rank: j + 1, cpt: u.cpt, rate: r2(u.rate), kept: j < n })) };
  }
  if (k === "mppr") {
    const pe = (c) => (RVUS.find((x) => x.cpt === c) || { pe: 0 }).pe;
    const order = step.ub.map((u, i) => ({ ...u, i, after: step.ua[i] ? step.ua[i].rate : u.rate })).sort((a, b) => pe(b.cpt) - pe(a.cpt));
    return { kind: "mppr", rows: order.map((u, j) => ({ rank: j + 1, cpt: u.cpt, pe: pe(u.cpt), rate: r2(u.rate), after: r2(u.after), full: j === 0 || u.cpt === "97010" })) };
  }
  return null;
}
function explainRun(res) {
  /* when no provision changes the amount, one sentence says it all */
  const moved = res.steps.filter((s) => s.met && s.r.calc.kind !== "appeal" && s.before != null && Math.abs(s.total - s.before) > 0.005);
  if (!moved.length) {
    const ran = res.steps.filter((s) => s.met && s.r.calc.kind !== "appeal");
    const why = res.start.visit != null ? "the contract's visit rate, paid once for the visit whatever codes or units are billed" : "the contract rate times units";
    const flat = ran.find((s) => s.r.calc.kind === "flat");
    if (flat) return [`Expected allowed ${fmt(res.final)}: ${flat.r.title} pays the visit once, whatever codes or units are billed.`];
    return [`Expected allowed ${fmt(res.final)}: ${why}.${ran.length ? ` ${ran.map((s) => s.r.title).join(" and ")} ${ran.length === 1 ? "applies but does" : "apply but do"} not change it.` : " No provision changes it."}`];
  }
  const out = [];
  const nU = res.d.lines.reduce((a, l) => a + l.units, 0);
  const short = (t) => t.replace(/ \(.*\)$/, "");
  const dd = (x) => (x < 0 ? "−" : "+") + fmt(Math.abs(x));
  out.push(res.start.visit != null ? `Starting amount ${fmt(res.start.total)}: the contract's visit rate.` : `Starting amount ${fmt(res.start.total)}: ${nU} units at their contract rates.`);
  let prev = res.start.total;
  res.steps.forEach((s) => {
    if (!s.met || s.r.calc.kind === "appeal") return;
    const before = s.before != null ? s.before : prev, after = s.total; prev = after;
    const rk = rankOf(s);
    if (rk && rk.kind === "units") {
      const cut = rk.rows.filter((x) => !x.kept);
      const grp = []; cut.forEach((x) => { const g = grp.find((y) => y.cpt === x.cpt); if (g) g.n++; else grp.push({ cpt: x.cpt, n: 1 }); });
      const names = grp.map((g) => g.cpt + (g.n > 1 ? " ×" + g.n : "")).join(", ").replace(/, ([^,]*)$/, " and $1");
      const ranks = cut.length === 1 ? `rank ${cut[0].rank}` : `ranks ${cut[0].rank}–${cut[cut.length - 1].rank}`;
      out.push(cut.length ? `${short(s.r.title)} (${rk.n}): pays the ${rk.n} highest-paying units. ${names} (${ranks}) ${cut.length === 1 ? "is" : "are"} not paid: ${dd(after - before)}.` : `${short(s.r.title)} (${rk.n}): ${rk.rows.length} units billed, within the limit. No change.`);
    } else if (rk && rk.kind === "mppr") {
      const top = rk.rows[0], cut = rk.rows.filter((x) => !x.full);
      out.push(`${short(s.r.title)}: ${top ? top.cpt + " has the highest PE RVU and is paid in full" : "nothing to reduce"}${cut.length ? `; the PE part of the other ${cut.length} unit${cut.length === 1 ? "" : "s"} is cut ${Number(s.r.calc.value) || 50}%` : ""}: ${dd(after - before)}.`);
    } else out.push(`${short(s.r.title)}: ${s.how} ${before === after ? "No change." : dd(after - before) + "."}`);
  });
  const skipped = res.steps.filter((s) => !s.met && s.r.calc.kind !== "appeal");
  if (skipped.length) out.push(`Did not apply: ${skipped.map((s) => short(s.r.title)).join(", ")}.`);
  out.push(`Expected allowed ${fmt(res.final)}.`);
  return out;
}
/* the EOB of a dry run is paid exactly the expected allowed, so the test only checks the logic */
function eobAtExpected(eob, res, c) {
  const fin = res.finalLines.some((x) => x == null) ? spreadVisit(res.d, res.steps, res.final, res.startUnits ? res.d.lines.map((_, li) => res.startUnits.filter((u) => u.li === li).reduce((a, u) => a + u.rate, 0)) : res.start.lines.map((x) => x || 0), res.start.visit != null || res.steps.some((s2) => s2.met && s2.r.calc.kind === "flat")) : res.finalLines;
  return { ...eob, lines: eob.lines.map((l, i) => { const p = r2(Math.max(0, fin[i] || 0)); return { ...l, paid: p, allowed: p, pr: 0, adj: splitAdj({ ...l, paid: p }, eob.cq, ptaPctOf(c)) }; }) };
}
function customEob(c, lines, cq) {
  const spec = { n: 0, lines: lines.filter((l) => l.cpt && Number(l.units) > 0).map((l) => [l.cpt, Number(l.units)]), paid: 0, cq };
  return { ...eobFromSpec(c, spec, "eob-custom-" + c.id), title: "Your example", note: "Procedures entered for this test", kind: "custom", own: true };
}

function sheetModel(res) {
  const ran = res.steps.filter((s) => s.met && s.r.calc.kind !== "appeal");
  const skipped = res.steps.filter((s) => !s.met && s.r.calc.kind !== "appeal");
  const unitMode = res.start.visit == null && ran.some((s) => s.r.calc.kind === "units" || s.r.calc.kind === "mppr") && ran.every((s) => s.visit == null);
  if (unitMode) {
    /* one row per billed unit, ranked by contract rate, so the unit limit and MPPR read top to bottom */
    const peOf = (cpt) => (RVUS.find((x) => x.cpt === cpt) || { pe: 0 }).pe;
    const items = res.startUnits.slice().sort((a, b) => b.rate - a.rate || a.uid - b.uid).map((u, k) => ({ ...u, rank: k + 1 }));
    const after = (s, u) => { const x = s.ua.find((v) => v.uid === u.uid); return x ? r2(x.rate) : null; };
    const finalOf = (u) => { let v = r2(u.rate); ran.forEach((s) => { v = after(s, u); }); return v; };
    const resultOf = (u) => {
      const parts = [];
      ran.forEach((s) => {
        const before = s.ub.find((v) => v.uid === u.uid), aft = s.ua.find((v) => v.uid === u.uid);
        if (!before) return;
        if (s.r.calc.kind === "units") { if (!aft) parts.push(`Over the ${Number(s.r.calc.value) || 4}-unit limit`); }
        else if (s.r.calc.kind === "mppr") { if (aft && Math.abs(aft.rate - before.rate) > 0.004) parts.push(`PE cut ${Number(s.r.calc.value) || 50}%`); else if (aft && before.rate > 0) parts.push("Highest PE, paid in full"); }
        else if (aft && Math.abs(aft.rate - before.rate) > 0.004) parts.push(s.r.title);
      });
      return parts.join("; ") || "Paid";
    };
    const cols = [
      { label: "Rank", num: true, line: (u) => u.rank, tot: "Total", how: "Units ranked by contract rate, highest first." },
      { label: "CPT", line: (u) => u.cpt, tot: "", how: "Procedure code from the EOB, one row per unit billed." },
      { label: "Contract rate", money: true, line: (u) => r2(u.rate), tot: res.start.total, how: "The contract rate for one unit, before any provision." },
    ];
    if (ran.some((s) => s.r.calc.kind === "mppr")) cols.push({ label: "PE RVU", line: (u) => peOf(u.cpt).toFixed(2), tot: "", how: "Practice-expense RVU, used by MPPR to pick the unit paid in full." });
    ran.forEach((s, k) => { if (k < ran.length - 1) cols.push({ label: "After " + s.r.title.replace(/ \(.*\)$/, ""), step: s, isNew: s.r.isNew, money: true, line: (u) => after(s, u), tot: s.total, how: s.how }); });
    cols.push({ label: "Expected allowed", money: true, line: (u) => finalOf(u), tot: res.final, how: "What each unit is expected to pay after the provisions." + (skipped.length ? ` Did not apply: ${skipped.map((x) => x.r.title).join(", ")}.` : "") });
    cols.push({ label: "Result", line: (u) => resultOf(u), tot: "", how: "What the provisions did to each unit." });
    return { cols, ran, items, unitMode };
  }
  const items = res.d.lines.map((l, li) => ({ ...l, li }));
  const cols = [
    { label: "CPT", line: (l) => l.cpt, tot: "Total", how: "Procedure code from the EOB." },
    { label: "Units", num: true, line: (l) => l.units, tot: res.d.lines.reduce((a, l) => a + l.units, 0), how: "Units billed, from the EOB." },
    { label: "Billed", money: true, line: (l) => l.billed, tot: res.billed, how: "Charges billed, from the EOB." },
    { label: "Starting amount", money: true, line: (l) => res.start.lines[l.li], tot: res.start.total, how: res.start.visit != null ? `Contract visit rate, $${res.start.visit.toFixed(2)}, priced once for the visit.` : "Contract rate times units, before any provision." },
  ];
  ran.forEach((s, k) => {
    const last = k === ran.length - 1;
    cols.push({ label: last ? "Expected allowed" : "After " + s.r.title.replace(/ \(.*\)$/, ""), step: s, isNew: s.r.isNew, money: true, line: (l) => (last ? res.finalLines[l.li] : s.lines[l.li]), tot: last ? res.final : s.total, how: `${last ? "After " + s.r.title + ". " : ""}${s.how}` + (last && skipped.length ? ` Did not apply: ${skipped.map((x) => x.r.title).join(", ")}.` : "") });
  });
  if (!ran.length) cols.push({ label: "Expected allowed", money: true, line: (l) => res.finalLines[l.li], tot: res.final, how: "No provision changed the amount." });
  return { cols, ran, items, unitMode: false };
}
function sheetRows(res) {
  const { cols, items } = sheetModel(res);
  return { head: cols.map((c) => c.label), rows: items.map((it) => cols.map((c) => c.line(it))), tot: cols.map((c) => c.tot) };
}
function downloadDryRunXlsx(res, eob, rule, c, rev) {
  const wb = XLSX.utils.book_new();
  const head = [[`Dry run: ${rule.title || "Untitled provision"}`], [`${c.masterPayer}, ${c.number}. ${eob.kind === "custom" ? "Your example" : "Historic example, " + eob.title.toLowerCase()}. Service date ${eob.dos}.`], [], ["AI generated summary"], [aiSummary(res, rev)], []];
  const grid = calcGrid(res, rev, head.length + 1);
  const ws = XLSX.utils.aoa_to_sheet([...head, ...gridToSheet(grid)]);
  ws["!cols"] = [{ wch: 10 }, { wch: 18 }, { wch: 7 }, { wch: 14 }, { wch: 10 }, { wch: 11 }, { wch: 22 }, { wch: 16 }, { wch: 16 }, { wch: 20 }];
  XLSX.utils.book_append_sheet(wb, ws, "Calculation");
  const eobSheet = XLSX.utils.aoa_to_sheet([["Payer", eob.payer], ["Plan", eob.plan], ["Patient", eob.patient], ["Claim", eob.claimNo], ["Service date", eob.dos], ["Remittance date", eob.remitDate], ["Check / EFT", eob.check], [], ["CPT", "Units", "Billed", "Allowed", "Paid", "Adjustments", "Adjustment total", "Patient responsibility"], ...eob.lines.map((l) => [l.cpt, l.units, l.billed, l.allowed, l.paid, l.adj.map((x) => `${x.code} ${x.amt.toFixed(2)}`).join("; "), r2(l.adj.reduce((x, y) => x + y.amt, 0)), l.pr])]);
  XLSX.utils.book_append_sheet(wb, eobSheet, "EOB");
  XLSX.writeFile(wb, `dry_run_${slug(c.masterPayer)}_${eob.claimNo}.xlsx`);
}
function EobDoc({ eob }) {
  const t = (k) => r2(eob.lines.reduce((a, l) => a + (k === "adj" ? l.adj.reduce((b, x) => b + x.amt, 0) : l[k]), 0));
  return (
    <div className="eob">
      <div className="eob-h"><div><div className="eob-payer">{eob.payer}</div><div className="muted small">Claims Processing, PO Box 4410</div></div><div className="eob-t">Explanation of Benefits<br /><span className="muted small">Remittance advice</span></div></div>
      <div className="eob-meta">
        <div><span>Provider</span>Ridgeline Physical Therapy Group</div><div><span>Check / EFT</span>{eob.check}</div>
        <div><span>Patient</span>{eob.patient}</div><div><span>Member ID</span>{eob.member}</div>
        <div><span>Claim number</span>{eob.claimNo}</div><div><span>Plan</span>{eob.plan}</div>
        <div><span>Service date</span>{ctDate(eob.dos)}</div><div><span>Paid on</span>{ctDate(eob.remitDate)}</div>
      </div>
      <table className="eob-t2">
        <thead><tr><th>CPT</th><th className="r">Units</th><th className="r">Charges</th><th className="r">Allowed</th><th className="r">Adjustment</th><th className="r">Patient resp.</th><th className="r">Paid</th></tr></thead>
        <tbody>{eob.lines.map((l, i) => <tr key={i}><td>{l.cpt}</td><td className="r">{l.units}</td><td className="r">{fmt(l.billed)}</td><td className="r">{fmt(l.allowed)}</td><td className="r">{l.adj.map((a, k) => <div key={k} className="eob-adj"><span className="eob-code">{a.code}</span> {fmt(a.amt)}</div>)}</td><td className="r">{fmt(l.pr)}</td><td className="r">{fmt(l.paid)}</td></tr>)}</tbody>
        <tfoot><tr><td>Total</td><td /><td className="r">{fmt(t("billed"))}</td><td className="r">{fmt(t("allowed"))}</td><td className="r">{fmt(t("adj"))}</td><td className="r">{fmt(t("pr"))}</td><td className="r">{fmt(t("paid"))}</td></tr></tfoot>
      </table>
      <div className="eob-legend"><b>CO-45</b> Charge exceeds fee schedule or maximum allowable. Contractual obligation, not billable to the patient.{eob.lines.some((l) => l.adj.some((a) => a.code === "CQ")) && <><br /><b>CQ</b> {eob.lines.find((l) => l.adj.some((a) => a.code === "CQ")).adj.find((a) => a.code === "CQ").label}: services furnished in whole or in part by a physical or occupational therapy assistant.</>}</div>
    </div>
  );
}
/* ---------- The calculation as a workbook: one table per tab, the same tabs as the downloaded Excel ----------
   Summary (the steps, answer first) · Lines (per procedure) · one tab per ranking provision (unit maximum, MPPR). */
/* Short summary shown above the workbook (design pattern: Air's "AI Generated" box). In the prototype it is written from the calculation itself. */
function aiSummary(res, rev) {
  const ran = res.steps.filter((s) => s.met && s.r.calc.kind !== "appeal");
  const d = r2(res.final - res.start.total);
  const moved = ran.filter((s) => s.before != null && Math.abs(s.total - s.before) > 0.005);
  if (!moved.length) {
    const flat = ran.find((s) => s.r.calc.kind === "flat");
    return flat ? `Expected allowed is ${fmt(res.final)}: the ${flat.r.title.replace(/ \(.*\)$/, "").toLowerCase()} pays the visit once, whatever codes or units are billed.` : `Expected allowed is ${fmt(res.final)}, the contract rate times units. No provision changes it.`;
  }
  const parts = moved.map((s) => {
    const ch = r2(s.total - s.before), rk = rankOf(s);
    if (rk && rk.kind === "units") { const cut = rk.rows.filter((x) => !x.kept); return `the ${rk.n}-unit maximum keeps the ${rk.n} highest-paying units and drops ${cut.length} (${cut.map((x) => x.cpt).join(", ")}), ${ch < 0 ? "−" : "+"}${fmt(Math.abs(ch))}`; }
    if (rk && rk.kind === "mppr") { const n = rk.rows.filter((x) => !x.full).length; return `MPPR pays ${rk.rows[0] ? rk.rows[0].cpt : "the top unit"} in full and cuts the practice-expense part of ${n} other unit${n === 1 ? "" : "s"}, ${ch < 0 ? "−" : "+"}${fmt(Math.abs(ch))}`; }
    return `${s.r.title.replace(/ \(.*\)$/, "").toLowerCase()} ${ch < 0 ? "lowers" : "raises"} it by ${fmt(Math.abs(ch))}`;
  });
  const order = parts.length > 1 ? `First ${parts[0]}; then ${parts.slice(1).join("; then ")}.` : `${parts[0].charAt(0).toUpperCase() + parts[0].slice(1)}.`;
  const revTxt = rev != null && Math.abs(rev - res.final) >= 0.05 ? ` Run in the reverse order it would be ${fmt(rev)}, so the priority order matters.` : "";
  return `Expected allowed is ${fmt(res.final)}, ${fmt(Math.abs(d))} ${d < 0 ? "less" : "more"} than the ${fmt(res.start.total)} starting amount. ${order}${revTxt}`;
}
function bookOf(res, rev) {
  const tabs = [];
  const exp = explainRun(res);
  const stepSentence = (title) => exp.find((t) => t.startsWith(title + ":")) || "";
  const ran = res.steps.filter((s) => s.met && s.r.calc.kind !== "appeal");
  const skipped = res.steps.filter((s) => !s.met && s.r.calc.kind !== "appeal");
  const rankTab = (s) => (s.r.calc.kind === "units" ? "units" : s.r.calc.kind === "mppr" ? "mppr" : null);
  /* Lines: one row per procedure line */
  const money = (v) => (v == null ? "visit" : v === "" ? "" : fmt(v));
  const chg = (v) => (v === "" || v == null ? "" : v < 0 ? "−" + fmt(-v) : v > 0 ? "+" + fmt(v) : fmt(0));
  const mid = ran.slice(0, -1);
  const lcols = [["CPT", 0, "Procedure code from the EOB."], ["Units", 1, "Units billed."], ["Contract rate", 1, "Contract rate for one unit, from the fee schedule."], ["Starting amount", 1, res.start.visit != null ? "The contract visit rate, priced once for the visit." : "Contract rate times units, before any provision."],
    ...mid.map((st) => ["After " + st.r.title, 1, st.how]), ["Expected allowed", 1, ran.length ? "After " + ran[ran.length - 1].r.title + ". " + ran[ran.length - 1].how : "No provision changed the amount."], ["Impact of Provisions", 1, "Expected allowed minus the starting amount."]];
  const alloc = res.finalLines.some((x) => x == null) ? spreadVisit(res.d, res.steps, res.final, res.d.lines.map((_, li) => res.startUnits.filter((u) => u.li === li).reduce((a, u) => a + u.rate, 0)), res.start.visit != null || res.steps.some((s2) => s2.met && s2.r.calc.kind === "flat")) : null;
  const lrows = res.d.lines.map((l, li) => { const st0 = res.start.lines[li], fin = res.finalLines[li] != null ? res.finalLines[li] : alloc ? alloc[li] : null;
    return { cells: [l.cpt, String(l.units), st0 != null && l.units ? fmt(r2(st0 / l.units)) : "visit", money(st0), ...mid.map((st) => money(st.lines ? st.lines[li] : null)), money(fin), st0 != null && fin != null ? chg(r2(fin - st0)) : ""] }; });
  lrows.push({ cells: ["Total", String(res.d.lines.reduce((x, l) => x + l.units, 0)), "", fmt(res.start.total), ...mid.map((st) => fmt(st.total)), fmt(res.final), chg(r2(res.final - res.start.total))], cls: "tot" });
  tabs.push({ key: "lines", name: "Lines", cols: lcols, rows: lrows });
  /* ranking tabs */
  ran.forEach((s) => {
    const rk = rankOf(s); if (!rk) return;
    if (rk.kind === "units") {
      let run = 0;
      const rows = rk.rows.map((x) => { if (x.kept) run = r2(run + x.rate); return { cells: [String(x.rank), x.cpt, fmt(x.rate), x.kept ? fmt(run) : "", x.kept ? "Paid" : "Over the limit"], cls: x.kept ? "" : "off", fx: x.kept ? `Rank ${x.rank}: ${x.cpt} at ${fmt(x.rate)} is within the top ${rk.n}, so it is paid. Running total ${fmt(run)}.` : `Rank ${x.rank}: ${x.cpt} is outside the top ${rk.n}, so it is not paid.` }; });
      const all = r2(rk.rows.reduce((a, x) => a + x.rate, 0));
      rows.push({ cells: ["", `Top ${rk.n} paid`, fmt(all), fmt(run), `−${fmt(r2(all - run))} vs all ${rk.rows.length}`], cls: "tot", fx: `All ${rk.rows.length} units would be ${fmt(all)}; the top ${rk.n} are ${fmt(run)}.` });
      tabs.push({ key: "units", name: `${rk.n}-unit max`, cols: [["Rank"], ["CPT"], ["Contract rate", 1, "Contract rate for one unit, used to rank the units."], ["Running total", 1, "Sum of the paid units so far."], ["Result"]], rows });
    } else {
      const pct = Number(s.r.calc.value) || 50;
      const rows = rk.rows.map((x) => ({ cells: [String(x.rank), x.cpt, x.pe.toFixed(2), fmt(x.rate), x.full ? "" : fmt(r2(x.rate - x.after)), fmt(x.after), x.full ? "Paid in full" : `PE cut ${pct}%`], cls: x.full ? "" : "", fx: x.full ? `Rank ${x.rank}: ${x.cpt} ${x.rank === 1 ? "has the highest practice-expense RVU" : "is not part of the reduction"}, so it is paid in full.` : `Rank ${x.rank}: ${x.cpt}'s practice-expense part is cut ${pct}%: ${fmt(x.rate)} becomes ${fmt(x.after)}.` }));
      const b = r2(rk.rows.reduce((a, x) => a + x.rate, 0)), a2 = r2(rk.rows.reduce((a, x) => a + x.after, 0));
      rows.push({ cells: ["", "Total", "", fmt(b), fmt(r2(b - a2)), fmt(a2), ""], cls: "tot", fx: `Before MPPR ${fmt(b)}, after ${fmt(a2)}.` });
      tabs.push({ key: "mppr", name: "MPPR", cols: [["Rank"], ["CPT"], ["PE RVU", 1, "Practice-expense RVU, used to rank the units."], ["Before", 1], ["Reduction", 1], ["After", 1], ["Result"]], rows });
    }
  });
  return tabs;
}
/* ---------- Calculation sheet: one block per provision, in run order, one row per unit (reviewer's layout) ----------
   Every input the provision uses is a column; blocks chain (each starts from the units the previous one left).
   The same grid feeds the screen and the Excel file, where the math is written as real formulas. */
function calcGrid(res, rev, top = 1) {
  const g = []; const R = () => top + g.length; /* Excel row number of the next row */
  const X = (v, o = {}) => ({ v, ...o });
  const nm = {}; res.startUnits.forEach((u) => { nm[u.cpt] = (nm[u.cpt] || 0) + 1; u.no = nm[u.cpt]; });
  const unitNo = (u) => (res.startUnits.find((x) => x.uid === u.uid) || {}).no || 1;
  const peOf = (c) => RVUS.find((x) => x.cpt === c) || { pe: 0, work: 0, mp: 0 };
  const totOf = (c) => { const r = peOf(c); return r2((r.work || 0) + (r.pe || 0) + (r.mp || 0)); };
  let k = 0, lastTotal = null;
  res.steps.forEach((s) => {
    if (s.r.calc.kind === "appeal") return;
    k++;
    if (!s.met) { g.push([X(`Provision ${k} · ${s.r.title}`, { cls: "title", mine: !!s.r.isNew })]); g.push([X(`Did not apply: ${(s.why || "conditions not met").toLowerCase()}.`, { cls: "muted" })]); g.push([]); return; }
    g.push([X(`Provision ${k} · ${s.r.title}`, { cls: "title", mine: !!s.r.isNew })]);
    const kind = s.r.calc.kind;
    if (kind === "units" && s.ub && s.visit == null) {
      const n = Number(s.r.calc.value) || 4;
      const order = s.ub.map((u, i) => ({ ...u, i })).sort((a, b) => b.rate - a.rate || a.uid - b.uid);
      const kept = new Set(order.slice(0, n).map((u) => u.uid));
      g.push(["Rate rank", "CPT", "Unit", "Contract rate", "PE RVU", "Retained", "Allowed after unit cap"].map((h, j) => X(h, { cls: "head", r: j === 0 || j >= 2 })));
      const r0 = R(); let rank = 0;
      order.forEach((u) => { const r = R(); const zero = u.rate === 0; if (!zero) rank++;
        g.push([X(zero ? "—" : rank, { t: "n", r: 1 }), X(u.cpt), X(unitNo(u), { t: "n", r: 1 }), X(r2(u.rate), { t: "$", r: 1 }), X(peOf(u.cpt).pe, { t: "rvu", r: 1 }), X(kept.has(u.uid) ? "Yes" : "No", { r: 0 }),
          X(kept.has(u.uid) ? r2(u.rate) : 0, { t: "$", r: 1, f: `IF(F${r}="Yes",D${r},0)`, note: `Retained units keep their contract rate; the others pay $0.00.` })]); });
      const r1 = R() - 1, rt = R();
      g.push([X(""), X("Total", { b: 1 }), X(order.length, { t: "n", r: 1, b: 1, f: `COUNT(C${r0}:C${r1})` }), X(r2(order.reduce((a, u) => a + u.rate, 0)), { t: "$", r: 1, b: 1, f: `SUM(D${r0}:D${r1})` }), X(""), X(kept.size, { t: "n", b: 1, f: `COUNTIF(F${r0}:F${r1},"Yes")`, r: 0 }), X(s.total, { t: "$", r: 1, b: 1, f: `SUM(G${r0}:G${r1})`, note: `The top ${n} units by contract rate are retained.` })].map((c) => ({ ...c, cls: "tot" })));
      lastTotal = `G${rt}`;
    } else if (kind === "mppr" && s.ub && s.visit == null) {
      const pct = (Number(s.r.calc.value) || 50) / 100;
      const order = s.ub.map((u, i) => ({ ...u, i, after: s.ua[i] ? s.ua[i].rate : u.rate })).sort((a, b) => peOf(b.cpt).pe - peOf(a.cpt).pe || a.uid - b.uid);
      g.push(["PE rank", "CPT", "Unit", "Contract rate", "PE RVU", "Total RVU", "PE share", "PE reduction rate", "Dollar reduction", "Allowed after MPPR"].map((h, j) => X(h, { cls: "head", r: j === 0 || j >= 2 })));
      const r0 = R();
      order.forEach((u, j) => { const r = R(); const full = j === 0 || u.cpt === "97010"; const rate = full ? 0 : pct;
        g.push([X(j + 1, { t: "n", r: 1, b: j === 0 }), X(u.cpt, { b: j === 0 }), X(unitNo(u), { t: "n", r: 1 }), X(r2(u.rate), { t: "$", r: 1 }), X(peOf(u.cpt).pe, { t: "rvu", r: 1 }), X(totOf(u.cpt), { t: "rvu", r: 1 }),
          X(totOf(u.cpt) ? peOf(u.cpt).pe / totOf(u.cpt) : 0, { t: "%", r: 1, f: `E${r}/F${r}`, note: "PE share = PE RVU ÷ Total RVU." }), X(rate, { t: "%0", r: 1, note: j === 0 ? "The unit with the highest PE RVU is paid in full." : `Each other unit's practice-expense part is cut ${pct * 100}%.` }),
          X(r2(u.after - u.rate), { t: "$", r: 1, f: `-D${r}*G${r}*H${r}`, note: "Dollar reduction = Contract rate × PE share × PE reduction rate." }), X(r2(u.after), { t: "$", r: 1, f: `D${r}+I${r}`, note: "Allowed = Contract rate + Dollar reduction." })]); });
      const r1 = R() - 1, rt = R();
      g.push([X(""), X("Total", { b: 1 }), X(order.length, { t: "n", r: 1, b: 1, f: `COUNT(C${r0}:C${r1})` }), X(r2(order.reduce((a, u) => a + u.rate, 0)), { t: "$", r: 1, b: 1, f: `SUM(D${r0}:D${r1})` }), X(""), X(""), X(""), X(""), X(r2(order.reduce((a, u) => a + (u.after - u.rate), 0)), { t: "$", r: 1, b: 1, f: `SUM(I${r0}:I${r1})` }), X(s.total, { t: "$", r: 1, b: 1, f: `SUM(J${r0}:J${r1})` })].map((c) => ({ ...c, cls: "tot" })));
      lastTotal = `J${rt}`;
    } else if (s.ub && s.ua && s.visit == null && s.ub.length === s.ua.length) {
      g.push(["#", "CPT", "Unit", "Before", "After", "Change"].map((h, j) => X(h, { cls: "head", r: j === 0 || j >= 2 })));
      const r0 = R();
      s.ub.forEach((u, j) => { const r = R(); g.push([X(j + 1, { t: "n", r: 1 }), X(u.cpt), X(unitNo(u), { t: "n", r: 1 }), X(r2(u.rate), { t: "$", r: 1 }), X(r2(s.ua[j].rate), { t: "$", r: 1, note: s.how }), X(r2(s.ua[j].rate - u.rate), { t: "$", r: 1, f: `E${r}-D${r}` })]); });
      const r1 = R() - 1, rt = R();
      g.push([X(""), X("Total", { b: 1 }), X(s.ub.length, { t: "n", r: 1, b: 1 }), X(s.before, { t: "$", r: 1, b: 1, f: `SUM(D${r0}:D${r1})` }), X(r2(s.ua.reduce((a, u) => a + u.rate, 0)), { t: "$", r: 1, b: 1, f: `SUM(E${r0}:E${r1})` }), X(r2(s.total - s.before), { t: "$", r: 1, b: 1, f: `SUM(F${r0}:F${r1})` })].map((c) => ({ ...c, cls: "tot" })));
      lastTotal = `E${rt}`;
    } else {
      g.push(["", "Applies to", "", "Before", "After", "Change"].map((h, j) => X(h, { cls: "head", r: j >= 2 })));
      const r = R();
      g.push([X(""), X("The visit"), X(""), X(s.before != null ? s.before : res.start.total, { t: "$", r: 1 }), X(s.total, { t: "$", r: 1, note: s.how }), X(r2(s.total - (s.before != null ? s.before : res.start.total)), { t: "$", r: 1, f: `E${r}-D${r}` })]);
      lastTotal = `E${r}`;
    }
    g.push([]);
  });
  if (!k) { g.push([X("Contract rates", { cls: "title" })]); g.push([X(""), X("The visit"), X(""), X(res.start.total, { t: "$", r: 1 })]); g.push([]); }
  g.push([X(""), X("Expected allowed", { b: 1 }), X(""), X(res.final, { t: "$", r: 1, b: 1, f: lastTotal || undefined, note: "The allowed amount after the last provision." })].map((c) => ({ ...c, cls: "final" })));
  if (rev != null && Math.abs(rev - res.final) >= 0.05) g.push([X(""), X("Reverse order", { cls: "muted" }), X(""), X(rev, { t: "$", r: 1, cls: "muted", note: "The same provisions run in the opposite order. Priority changes the result." })]);
  return g;
}
const gridShow = (c) => {
  if (!c || c.v === "" || c.v == null) return "";
  if (c.t === "$") return c.v < 0 ? `(${fmt(-c.v)})` : fmt(c.v);
  if (c.t === "%") return (c.v * 100).toFixed(2) + "%";
  if (c.t === "%0") return Math.round(c.v * 100) + "%";
  if (c.t === "rvu") return Number(c.v).toFixed(2);
  return String(c.v);
};
const gridFmt = { "$": '"$"#,##0.00;[Red]("$"#,##0.00)', "%": "0.00%", "%0": "0%", rvu: "0.00", n: "0" };
function gridToSheet(g) {
  return g.map((row) => row.map((c) => (c && c.v !== "" && c.v != null ? (typeof c.v === "number" ? { t: "n", v: c.v, ...(c.f ? { f: c.f } : {}), ...(gridFmt[c.t] ? { z: gridFmt[c.t] } : {}) } : { t: "s", v: String(c.v) }) : null)));
}
function GridSheet({ grid, sel, setSel }) {
  const W = Math.max(...grid.map((r) => r.length), 1);
  return (
    <table className="xl-t xg">
      <thead><tr><th className="xl-c0" />{Array.from({ length: W }, (_, i) => <th key={i} className={"xl-col" + (i === sel.c ? " on" : "")}>{COLS_AZ[i]}</th>)}</tr></thead>
      <tbody>
        {grid.map((row, ri) => {
          const title = row.length === 1 && row[0] && (row[0].cls === "title" || row[0].cls === "muted");
          return (
            <tr key={ri} className={row[0] ? "xg-" + (row[0].cls || "") : ""}>
              <td className="xl-c0">{ri + 1}</td>
              {title ? <td colSpan={W} className={row[0].cls === "title" ? "xg-title" + (row[0].mine ? " mine" : "") : "xg-note"} onClick={() => setSel({ r: ri, c: 0 })}>{row[0].v}{row[0].mine && <span className="xg-tag">This provision</span>}</td>
                : Array.from({ length: W }, (_, ci) => { const c = row[ci]; return (
                  <td key={ci} className={[c && c.r ? "r" : "", c && c.cls === "head" ? "xg-h" : "", c && (c.cls === "tot" || c.cls === "final") ? "xg-tot" : "", c && c.b ? "b" : "", c && c.t === "$" && c.v < 0 ? "neg" : "", ri === sel.r && ci === sel.c ? "sel" : ""].join(" ")} onClick={() => setSel({ r: ri, c: ci })}>{gridShow(c)}</td>); })}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
function CalcBook({ res, rev }) {
  const grid = calcGrid(res, rev, 1);
  const lines = bookOf(res, rev).find((t) => t.key === "lines");
  const summary = aiSummary(res, rev);
  const [tab, setTab] = useState("calc");
  const finRow = grid.findIndex((r) => r[0] && r[0].cls === "final");
  const [sel, setSel] = useState({ r: finRow, c: 3 });
  const [lsel, setLsel] = useState({ r: lines.rows.length - 1, c: lines.cols.length - 2 });
  const cell = tab === "calc" ? (grid[sel.r] || [])[sel.c] : null;
  const fx = tab === "calc" ? (cell ? (cell.f ? "=" + cell.f + (cell.note ? "   ·   " + cell.note : "") : cell.note || gridShow(cell)) : "") : ((lines.rows[lsel.r] || {}).fx || (lines.cols[lsel.c] || [])[2] || "");
  const ref = tab === "calc" ? `${COLS_AZ[sel.c]}${sel.r + 1}` : `${COLS_AZ[lsel.c]}${lsel.r + 2}`;
  return (
    <div className="xl xbook">
      <div className="ai-sum"><div className="ai-sum-k"><Sparkles size={14} />AI Generated</div><div className="ai-sum-t">{summary}</div></div>
      <div className="xl-fx"><span className="xl-ref">{ref}</span><span className="xl-fxi">fx</span><span className="xl-fxt" title={fx}>{fx}</span></div>
      <div className="xl-wrap">
        {tab === "calc" ? <GridSheet grid={grid} sel={sel} setSel={setSel} /> : (
          <table className="xl-t">
            <thead><tr><th className="xl-c0" />{lines.cols.map((_, i) => <th key={i} className={"xl-col" + (i === lsel.c ? " on" : "")}>{COLS_AZ[i]}</th>)}</tr></thead>
            <tbody>
              <tr><td className="xl-c0">1</td>{lines.cols.map(([h, r], i) => <td key={i} className={"xl-h" + (r ? " r" : "")} title={h}>{h}</td>)}</tr>
              {lines.rows.map((rw, ri) => <tr key={ri} className={rw.cls === "tot" ? "xl-tot" : ""}><td className="xl-c0">{ri + 2}</td>{rw.cells.map((v, ci) => <td key={ci} className={(lines.cols[ci] && lines.cols[ci][1] ? "r" : "") + (ri === lsel.r && ci === lsel.c ? " sel" : "")} onClick={() => setLsel({ r: ri, c: ci })}>{v}</td>)}</tr>)}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

function CalcSheet({ res }) {
  const { cols, items, unitMode } = sheetModel(res);
  const [selCol, setSelCol] = useState(cols.findIndex((c) => c.label === "Expected allowed"));
  const sel = cols[Math.min(selCol, cols.length - 1)] || cols[0];
  const cell = (c, v) => (v === "" ? "" : v == null ? <span className="muted">{unitMode ? "Not paid" : "visit"}</span> : c.money ? fmt(v) : v);
  const cut = (it) => unitMode && cols[cols.length - 2].line(it) == null;
  return (
    <div className="xl">
      <div className="xl-fx"><span className="xl-ref">{COLS_AZ[selCol]}1</span><span className="xl-fxi">fx</span><span className="xl-fxt" title={sel.how}>{sel.how}</span></div>
      <div className="xl-wrap">
        <table className="xl-t">
          <thead><tr><th className="xl-c0" />{cols.map((_, i) => <th key={i} className={"xl-col" + (i === selCol ? " on" : "")} onClick={() => setSelCol(i)}>{COLS_AZ[i]}</th>)}</tr></thead>
          <tbody>
            <tr><td className="xl-c0">1</td>{cols.map((c, i) => <td key={i} className={"xl-h" + (i === selCol ? " on" : "") + (c.isNew ? " new" : "")} onClick={() => setSelCol(i)} title={c.step ? c.step.r.title : c.label}>{c.label}</td>)}</tr>
            {items.map((it, ri) => <tr key={ri} className={cut(it) ? "xl-cut" : ""}><td className="xl-c0">{ri + 2}</td>{cols.map((c, i) => <td key={i} className={(c.money || c.num ? "r" : "") + (c.label === "Result" ? " res" : "") + (i === selCol ? " on" : "")} onClick={() => setSelCol(i)}>{cell(c, c.line(it))}</td>)}</tr>)}
            <tr className="xl-tot"><td className="xl-c0">{items.length + 2}</td>{cols.map((c, i) => <td key={i} className={(c.money || c.num ? "r" : "") + (i === selCol ? " on" : "")} onClick={() => setSelCol(i)}>{c.money ? fmt(c.tot) : c.tot}</td>)}</tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
function DryRunView({ rule, contract, noun, scope, setScope, eob, onClose, toast }) {
  const rules = orderedRules(rule, contract, scope);
  const res = chainForSheet(rules, contract, eob);
  const [leftW, setLeftW] = useState(null);
  const all9 = allProvTerms(DEFAULT_CONTRACTS).length;
  const applies = scope === "all" ? rules.length - 1 : 0;
  const verdict = res.variance > 0.005 ? `Underpayment flagged: ${fmt(res.variance)}` : res.variance < -0.005 ? `Overpaid by ${fmt(-res.variance)}` : "Paid as expected";
  const matched = res.steps.find((s) => s.r.isNew);
  return (
    <div className="drv" role="dialog" aria-label="Dry run">
      <div className="drv-top">
        <h4 className="drv-t">Dry run: {rule.title || `Untitled ${noun}`}</h4>
        <div className="bd-tl dr-scope" role="tablist" aria-label="Dry run scope">{[["one", `This ${noun}`], ["all", "All provisions"]].map(([k, l]) => <button key={k} type="button" role="tab" aria-selected={scope === k} className={"bd-t" + (scope === k ? " on" : "")} onClick={() => setScope(k)}>{l}</button>)}</div>
        <span className="grow" />
        <DsBtn kind="secondary" prefix={<Download size={15} />} onClick={() => { downloadDryRunXlsx(res, eob, rule, contract); toast("Downloaded the Excel output"); }}>Download Excel</DsBtn>
        <button className="icon" aria-label="Close the dry run" onClick={onClose}><X size={18} /></button>
      </div>
      <div className={"drv-sum " + (res.variance > 0.005 ? "bad" : "ok")}>
        <b>Test complete:</b> {rule.title || `Untitled ${noun}`} {matched && matched.met ? "matched" : "did not match"} {eob.kind === "sample" ? "the sample EOB" : "claim " + eob.claimNo} for {contract.masterPayer}. Expected allowed {fmt(res.final)}, paid {fmt(res.paid)}. <b>{verdict}.</b>
        {scope === "all" && <span className="muted"> {all9} provisions checked, {applies + 1} apply to this contract and ran in priority order.</span>}
      </div>
      <div className="drv-body" style={leftW ? { gridTemplateColumns: `${leftW}px minmax(0,1fr)` } : undefined}>
        <section className="drv-l" aria-label="EOB">
          <div className="drv-ph"><FileText size={16} /><span className="b">{eob.title}</span><span className="muted small">{eob.note}</span></div>
          <div className="drv-pdf"><EobDoc eob={eob} /></div>
          <PbResizer label="Resize the EOB" value={leftW || 520} min={360} max={900} onChange={(v) => setLeftW(v)} />
        </section>
        <section className="drv-r" aria-label="Calculation sheet">
          <div className="drv-ph"><FileSpreadsheet size={16} /><span className="b">Calculation</span><span className="muted small">dry_run_{slug(contract.masterPayer)}_{eob.claimNo}.xlsx</span></div>
          <CalcSheet res={res} />
          <div className="drv-notes">{res.steps.map((s, i) => <div key={i} className={"drv-n" + (s.met ? "" : " skip") + (s.r.isNew ? " new" : "")}><span className="drv-nk">{s.r.isNew ? `This ${noun}` : `Priority ${s.r.priority}`}</span><span className="b">{s.r.title}</span><span className="muted small">{s.met ? s.how : "Skipped, conditions not met"}</span></div>)}</div>
        </section>
      </div>
    </div>
  );
}
/* Hovering (or focusing) the provision name in a dry run header shows what is being tested */
function TestTip({ name, rule, contract, noun }) {
  const pr = rule && rule.priority !== "" && rule.priority != null ? rule.priority : "last";
  const ref = useRef(null); const [pos, setPos] = useState(null);
  const show = () => { const r = ref.current && ref.current.getBoundingClientRect(); if (r) setPos({ left: r.left, top: r.bottom + 8 }); };
  return (
    <span ref={ref} className="ttip" tabIndex={0} aria-describedby="ttip-body" onMouseEnter={show} onMouseLeave={() => setPos(null)} onFocus={show} onBlur={() => setPos(null)}>
      <span className="ttip-n">{name}</span>
      {pos && <span className="ttip-b" role="tooltip" id="ttip-body" style={{ left: pos.left, top: pos.top }}>
        <span className="muted small">Testing</span>
        <span className="b">{(rule && rule.title) || "Untitled " + noun}</span>
        <span className="small">Priority {pr} · runs with {contract ? contract.masterPayer + "'s" : "the contract's"} other active provisions, in priority order</span>
      </span>}
    </span>
  );
}
function DryRunLauncher({ rule, contract, isProv, noun, onOpen, last, init }) {
  const opts = useMemo(() => eobOptionsFor(contract, "sample"), [contract && contract.id]);
  const [pick, setPick] = useState(init && init.eob && init.eob.kind !== "custom" ? init.eob.id : "");
  const [source, setSource] = useState(init && init.eob && init.eob.kind === "custom" ? "custom" : "historic");
  const seedLines = (o) => (o ? o.lines.map((l) => ({ cpt: l.cpt, units: l.units })) : [{ cpt: "97110", units: 2 }, { cpt: "97140", units: 1 }]);
  const [lines, setLines] = useState(() => (init && init.eob && init.eob.kind === "custom" ? seedLines(init.eob) : seedLines(opts[0])));
  const [cq, setCq] = useState(!!(init && init.eob && init.eob.kind === "custom" && init.eob.cq));
  const [hasCustom, setHasCustom] = useState(!!(init && init.eob && init.eob.kind === "custom"));
  const [fromId, setFromId] = useState(init && init.eob && init.eob.fromId ? init.eob.fromId : "");
  useEffect(() => { if (!opts.some((o) => o.id === pick)) { const pref = rule.calc.kind === "mod" && opts.find((o) => o.cq); setPick(pref ? pref.id : opts[0] ? opts[0].id : ""); } }, [opts]); // eslint-disable-line
  const scope = "all"; /* a dry run always runs the contract's active provisions in priority order */
  if (!isProv) return <p className="muted">Dry runs for billing rules are not part of this demo.</p>;
  if (!contract) return <p className="muted">Choose a contract in Scope to dry run this provision.</p>;
  const custom = (ls = lines, q = cq) => ({ ...customEob(contract, ls, q), fromId });
  const eob = source === "custom" ? custom() : opts.find((o) => o.id === pick);
  const rerun = (patch) => { if (!init) return; const s2 = { scope, eob, ...patch }; if (s2.eob && s2.eob.lines.length) onOpen(s2); };
  const setL = (ls) => { setLines(ls); rerun({ eob: custom(ls) }); };
  return (
    <div className="dr">
      <fieldset className="dr-rad"><legend className="dsf-l">Example EOB</legend>
        {opts.length > 0 && !opts[0].own && <p className="muted small dr-rp">No EOB on file for {contract.masterPayer}, so these use other contracts' procedures at {contract.masterPayer}'s rates.</p>}
        {opts.map((o) => {
          const on = source === "historic" && pick === o.id;
          return (
            <div key={o.id} className={"dr-ro" + (on ? " on" : "")}>
              <label className="dr-ro-l">
                <input type="radio" name={"eob-" + contract.id} checked={on} onChange={() => { setSource("historic"); setPick(o.id); rerun({ eob: o }); }} />
                <span className="dr-rt"><span className="b">{o.title}{o.own && <span className="dr-own"> · {contract.masterPayer}</span>}</span><span className="muted small">{o.lines.map((l) => l.cpt + (l.units > 1 ? " ×" + l.units : "") + (o.cq ? " CQ" : "")).join(", ")}</span></span>
              </label>
            </div>
          );
        })}
        {hasCustom && (
          <div className={"dr-ro dr-ro-own" + (source === "custom" ? " on" : "")} onClick={(e) => { if (source !== "custom" && !e.target.closest("select, input, button")) { setSource("custom"); rerun({ eob: custom() }); } }}>
            <span className="dr-rt grow">
              <span className="dr-own-h"><span className="dr-own-hl"><input type="radio" name={"eob-" + contract.id} checked={source === "custom"} onChange={() => { setSource("custom"); rerun({ eob: custom() }); }} aria-label="Your example" /><span className="b">Your example</span></span><button className="link small" title="Go back to the historic EOB" onClick={() => { setHasCustom(false); setSource("historic"); const o = opts.find((x) => x.id === pick) || opts[0]; if (o) { setPick(o.id); rerun({ eob: o }); } }}>Remove</button></span>
              <span className="dr-own-ex">
                {lines.map((l, i2) => (
                  <span key={i2} className="dr-pl">
                    <label className="dsf grow"><span className="sr-only">Procedure {i2 + 1}</span><span className="dsf-box"><select value={l.cpt} aria-label={"Procedure " + (i2 + 1)} onChange={(e) => setL(lines.map((x, k) => (k === i2 ? { ...x, cpt: e.target.value } : x)))}>{KNOWN_CPTS.map(([v, lab]) => <option key={v} value={v}>{lab}</option>)}</select><ChevronDown size={16} className="dsf-ic" /></span></label>
                    <label className="dsf dr-u"><span className="sr-only">Units</span><span className="dsf-box"><input inputMode="numeric" aria-label={"Units for procedure " + (i2 + 1)} value={l.units} onChange={(e) => { const v = e.target.value.replace(/[^\d]/g, "").slice(0, 2); setL(lines.map((x, k) => (k === i2 ? { ...x, units: v === "" ? "" : Number(v) } : x))); }} /></span></label>
                    <button className="icon" aria-label={"Remove procedure " + (i2 + 1)} disabled={lines.length === 1} onClick={() => setL(lines.filter((_, k) => k !== i2))}><Trash2 size={16} /></button>
                  </span>
                ))}
                <span className="dr-own-ft"><DsBtn kind="tertiary" className="pe-add" prefix={<Plus size={16} />} onClick={() => setL([...lines, { cpt: "97110", units: 1 }])}>Procedure</DsBtn></span>
                <label className="dr-cq"><input type="checkbox" checked={cq} onChange={(e) => { setCq(e.target.checked); rerun({ eob: custom(lines, e.target.checked) }); }} />Billed by an assistant (modifier CQ)</label>
              </span>
            </span>
          </div>
        )}
        {!hasCustom && <DsBtn kind="tertiary" className="pe-add" prefix={<Plus size={16} />} onClick={() => { const o = opts.find((x) => x.id === pick) || opts[0]; const ls = seedLines(o); setLines(ls); setCq(!!(o && o.cq)); setHasCustom(true); setSource("custom"); rerun({ eob: custom(ls, !!(o && o.cq)) }); }}>Your example</DsBtn>}
      </fieldset>
      {!init && <DsBtn kind="primary" className="dr-run" disabled={!eob || !eob.lines.length} prefix={<Play size={14} />} onClick={() => onOpen({ scope, eob })}>Run dry run</DsBtn>}
    </div>
  );
}

/* Step control from bulk.jsx (Claims file Page Navigation): "1 of 2: Provisions" with a menu of steps and their status */
function StepJump({ steps, current, onPick }) {
  const [open, setOpen] = useState(false);
  const ref = usePop(open, () => setOpen(false));
  const i = Math.max(0, steps.findIndex((x) => x.k === current));
  return (
    <span className="popwrap" ref={ref}>
      <DsBtn kind="neutral" className="sj" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(!open)} suffix={<span className="sj-caret" aria-hidden="true" />}>{i + 1} of {steps.length}: {steps[i].l}</DsBtn>
      {open && (
        <div className="menu sj-menu" role="menu" aria-label="Steps">
          {steps.map((x, k) => (
            <button key={x.k} type="button" role="menuitem" disabled={x.off} aria-current={x.k === current ? "step" : undefined} className={"sj-i" + (x.k === current ? " on" : "")} onClick={() => { setOpen(false); onPick(x.k); }}>
              <span className={"sj-n" + (x.k === current ? " on" : "")} aria-hidden="true">{k + 1}</span>
              <span className="sj-tx"><span>{x.l}</span><span className="sj-st">{x.st}</span></span>
            </button>
          ))}
        </div>
      )}
    </span>
  );
}
function RuleBuilder({ type, contracts, onCancel, onSubmit, toast, seed, onExitDry }) {
  useAlloc(); /* the dry run re-allocates when the practice setting changes */
  const isProv = type === "provisions";
  const noun = isProv ? "provision" : "rule";
  const [rules, setRules] = useState(() => [seed && seed.rule ? seed.rule : newRule(type, 0)]);
  const [active, setActive] = useState(rules[0].id);
  const [navOff, setNavOff] = useState(false), [navW, setNavW] = useState(300);
  const seedDry = useMemo(() => (seed && seed.dry && seed.rule ? (() => { const sc = contracts.find((x) => x.id === seed.rule.scope); const opts0 = sc ? eobOptionsFor(sc, "sample") : []; const eob = (seed.rule.calc.kind === "mod" && opts0.find((o) => o.cq)) || opts0[0]; return eob ? { scope: "all", eob, id: seed.rule.id } : null; })() : null), []); // eslint-disable-line
  const [panel, setPanel] = useState("preview"), [panW, setPanW] = useState(null), [lastTab, setLastTab] = useState("preview");
  const [grpOpen, setGrpOpen] = useState(true);
  const [secOpen, setSecOpen] = useState({ general: true, desc: true, cond: true, calc: true, dates: true });
  const [touched, setTouched] = useState({});
  const [step, setStep] = useState("build");
  const [drv, setDrv] = useState(seedDry), [lastRun, setLastRun] = useState({});
  const [calcW, setCalcW] = useState(null); /* null = EOB and sheet share the space equally; dragging the sheet edge sets a width */
  const calcRef = useRef(null); const [calcMeasured, setCalcMeasured] = useState(0);
  useEffect(() => { const m = () => { if (calcRef.current) setCalcMeasured(calcRef.current.offsetWidth); }; m(); const t = setTimeout(m, 500); window.addEventListener("resize", m); return () => { clearTimeout(t); window.removeEventListener("resize", m); }; }, [drv, calcW]);
  const [phase, setPhase] = useState(null);
  /* collapse / expand0 / expand1: the editor folds to the left when a dry run starts */
  const bodyRef = useRef(null);
  const cur = rules.find((r) => r.id === active) || rules[0];
  const up = (patch) => setRules((rs) => rs.map((r) => (r.id === cur.id ? { ...r, ...patch } : r)));
  const upCond = (i, patch) => up({ conds: cur.conds.map((x, k) => (k === i ? { ...x, ...patch } : x)) });
  const chosen = rules;
  const ready = chosen.filter((r) => !ruleErrors(r).length);
  const allOn = rules.every((r) => r.on);
  const typeLabel = isProv ? "Contract provisions" : type;
  const scrollTo = (id) => setTimeout(() => { const el = document.getElementById("ed-" + id); if (el && el.scrollIntoView) el.scrollIntoView({ block: "start", behavior: "smooth" }); }, 60);
  const add = () => { const r = newRule(type, rules.length, true); setRules((rs) => [...rs, r]); setActive(r.id); scrollTo(r.id); };
  const remove = (id) => { const rest = rules.filter((r) => r.id !== id); if (!rest.length) return; setRules(rest); if (active === id) setActive(rest[0].id); };
  const dup = (r) => { const d = { ...r, id: "nr" + Date.now(), title: r.title ? r.title + " (copy)" : "" }; setRules((rs) => [...rs, d]); setActive(d.id); setTimeout(() => { const el = document.getElementById("ed-" + d.id); if (el && el.scrollIntoView) el.scrollIntoView({ block: "start", behavior: "smooth" }); }, 60); };
  const ONE = true; /* one provision at a time: each section is its own card, the name lives in General */
  const S = (k, title, body) => (
    <div className="pb-sec">
      <button type="button" className="pb-sh" aria-expanded={secOpen[k]} onClick={() => setSecOpen({ ...secOpen, [k]: !secOpen[k] })}><ChevronRight size={16} className={secOpen[k] ? "rot" : ""} aria-hidden="true" />{title}</button>
      {secOpen[k] && <div className="pb-in">{body}</div>}
    </div>
  );
  const errs = ruleErrors(cur);
  const showErr = (f) => touched[cur.id + f];
  const sent = ruleSentence(cur, contracts);
  const c = contracts.find((x) => x.id === cur.scope);
  const calcK = CALC_KINDS.find((x) => x[0] === cur.calc.kind);
  const fakeTerm = { summary: cur.explain || sent.then, when: sent.when, then: sent.then, category: cur.calc.kind === "appeal" ? "Appeals" : "Rate" };
  const mx = isProv && c ? mathOf(c, fakeTerm, null) : null;
  const NAV_MIN = 180, navNow = navW; /* while testing, the list shrinks to its smallest open width */
  const panelW = panW || 440; /* one width for Preview, JSON and Test until the user drags it */
  const json = JSON.stringify({ type: isProv ? "contract_provision" : slug(type), title: cur.title || `Untitled ${noun}`, priority: cur.priority === "" ? null : Number(cur.priority), scope: c ? { contract: c.number, payer: c.masterPayer } : null, effective: { start: cur.start || null, end: cur.end || null }, conditions: { match: cur.match.toLowerCase(), rules: cur.conds.filter((x) => x.field) }, [isProv ? "calculation" : "action"]: isProv ? { kind: cur.calc.kind, value: cur.calc.value === "" ? null : Number(cur.calc.value), unit: calcK ? calcK[2] : null } : { name: cur.calc.kind }, reason: cur.reason, explanation: cur.explain }, null, 2);
  const testN = c ? CLAIMS.filter((d) => (c.plans || []).some((p) => p.plan === d.plan)).length : 0;
  const goReview = () => { setTouched(Object.fromEntries(rules.flatMap((r) => ["reason", "explain", "scope"].map((f) => [r.id + f, true])))); const bad = rules.find((r) => ruleErrors(r).length); if (bad) { if (drv) closeDrv(); setActive(bad.id); setTimeout(() => { const el = document.getElementById("ed-" + bad.id); if (el && el.scrollIntoView) el.scrollIntoView({ block: "start", behavior: "smooth" }); }, 480); toast("Complete the highlighted fields first"); return false; } setStep("review"); return true; };
  const submit = () => onSubmit(chosen.map((r) => ({ ...r, sent: ruleSentence(r, contracts) })));
  const stepLabel = isProv ? "Provisions" : "Rules";
  const editorCard = (r) => {
    const rc = contracts.find((x) => x.id === r.scope), rK = CALC_KINDS.find((x) => x[0] === r.calc.kind);
    const upR = (patch) => setRules((rs) => rs.map((x) => (x.id === r.id ? { ...x, ...patch } : x)));
    const upC = (i, patch) => upR({ conds: r.conds.map((x, k) => (k === i ? { ...x, ...patch } : x)) });
    const showE = (f) => touched[r.id + f];
    return (
          <section key={r.id} id={"ed-" + r.id} className={ONE ? "pb-card one" : "bd-card pb-card" + (r.id === cur.id ? " act" : "")} aria-label={(r.title || `Untitled ${noun}`) + (!ONE && r.id === cur.id ? ", selected" : "")} onMouseDown={() => setActive(r.id)} onFocusCapture={() => setActive(r.id)}>
            {ONE ? (!panel && <div className="pb-one-bar"><DsBtn kind="tertiary" prefix={<Eye size={16} />} onClick={() => setPanel(lastTab)}>Show preview</DsBtn></div>) : <div className="pb-ch">
              <input className="pb-title" placeholder={`Untitled ${noun}`} aria-label="Name" value={r.title} onChange={(e) => upR({ title: e.target.value })} />
              <span className="grow" />
              {!panel && <DsBtn kind="tertiary" prefix={<Eye size={16} />} onClick={() => setPanel(lastTab)}>Show preview</DsBtn>}
              <button className="icon" aria-label="Duplicate" title="Duplicate" onClick={() => dup(r)}><Copy size={16} /></button>
            </div>}
            {S("general", "General", (
              <div className="fxg">
                {ONE && <DsField wide label="Name" value={r.title} placeholder={`Untitled ${noun}`} onChange={(v) => upR({ title: v })} />}
                <DsField label="Rule ID" value="Assigned when published" disabled />
                <DsField label="Rule Type" type="select" value={typeLabel} options={[typeLabel]} disabled />
                <DsField label="Priority" value={r.priority} placeholder="0 runs first" onChange={(v) => upR({ priority: v.replace(/[^\d]/g, "") })} />
                {isProv
                  ? <DsField label="Scope (contract)" required type="select" value={r.scope} onChange={(v) => { upR({ scope: v }); setTouched({ ...touched, [r.id + "scope"]: true }); }} options={[["", "Choose a contract"], ...contracts.map((x) => [x.id, `${x.masterPayer}, ${x.number} (v${x.version || 1})`])]} error={showE("scope") && !r.scope ? "Choose the contract this provision belongs to" : ""} />
                  : <DsField label="Site" type="select" value={r.scope} onChange={(v) => upR({ scope: v })} options={[["", "All sites"], ...FACILITIES.map((f) => [f.name || f, f.name || f])]} />}
              </div>
            ))}
            {S("desc", "Description", (
              <div className="fxg">
                <DsField wide label="Reason for rule" required type="area" rows={3} placeholder="Reason for rule" value={r.reason} onChange={(v) => upR({ reason: v })} error={showE("reason") && !r.reason.trim() ? "Reason for rule is required" : ""} />
                <DsField wide label="Explanation of rule" required type="area" rows={3} placeholder="Explanation of rule" value={r.explain} onChange={(v) => upR({ explain: v })} error={showE("explain") && !r.explain.trim() ? "Explanation of rule is required" : ""} />
              </div>
            ))}
            {S("cond", "Conditions", (
              <div className="pb-cond">
                <div className="pb-if"><span>If</span><span className="seg sm" role="group" aria-label="Match">{["ALL", "ANY"].map((m) => <button key={m} type="button" className={r.match === m ? "on" : ""} aria-pressed={r.match === m} onClick={() => upR({ match: m })}>{m}</button>)}</span><span>conditions are satisfied</span></div>
                {r.conds.map((x, i) => (
                  <div key={i} className="pb-crow">
                    <GripVertical size={16} className="muted" aria-hidden="true" />
                    <DsField label="Condition" type="select" value={x.field} onChange={(v) => upC(i, { field: v })} options={[["", "Choose a field"], ...COND_FIELDS[isProv ? "provisions" : "other"].map((f) => [f, f])]} />
                    <DsField label="Operator" type="select" value={x.op} disabled={!x.field} onChange={(v) => upC(i, { op: v })} options={[["", "Choose"], ...COND_OPS.map((o) => [o, o])]} />
                    <DsField label="Value" value={x.value} disabled={!x.op} placeholder={x.field === "CPT code" ? "97110, 97112" : x.field === "Modifier" ? "CQ" : ""} onChange={(v) => upC(i, { value: v })} />
                    <button className="icon" aria-label={"Delete condition " + (i + 1)} disabled={r.conds.length === 1} onClick={() => upR({ conds: r.conds.filter((_, k) => k !== i) })}><Trash2 size={16} /></button>
                  </div>
                ))}
                <div className="row gap"><DsBtn kind="tertiary" prefix={<Plus size={16} />} onClick={() => upR({ conds: [...r.conds, { field: "", op: "", value: "" }] })}>Condition</DsBtn><DsBtn kind="tertiary" prefix={<Plus size={16} />} onClick={() => toast("Subgroups are not part of this demo")}>Subgroup</DsBtn><DsBtn kind="tertiary" prefix={<Plus size={16} />} onClick={() => toast("Groups are not part of this demo")}>Group</DsBtn></div>
              </div>
            ))}
            {S("calc", isProv ? "Calculation" : "Actions", (
              <div className="fxg">
                <DsField label={isProv ? "Calculation" : "Action"} type="select" value={r.calc.kind} onChange={(v) => upR({ calc: { ...r.calc, kind: v } })} options={isProv ? CALC_KINDS.map((k) => [k[0], k[1]]) : RULE_ACTIONS.map((a) => [a, a])} />
                {isProv ? <DsField label={"Value (" + (rK ? rK[2] : "") + ")"} value={r.calc.value} placeholder={rK && rK[2].startsWith("$") ? "110.00" : "50"} onChange={(v) => upR({ calc: { ...r.calc, value: v.replace(/[^\d.]/g, "") } })} />
                  : <DsField label="Replace with" value={r.calc.value} onChange={(v) => upR({ calc: { ...r.calc, value: v } })} />}
              </div>
            ))}
            {S("dates", "Effective dates", (
              <div className="fxg">
                <DsField label="Start" type="date" value={r.start} onChange={(v) => upR({ start: v })} helper={rc && !r.start ? `Defaults to the contract start, ${ctDate(rc.effectiveStart)}` : ""} />
                <DsField label="End" type="date" value={r.end} onChange={(v) => upR({ end: v })} helper={rc && !r.end ? `Defaults to the contract end, ${ctDate(rc.effectiveEnd)}` : ""} />
              </div>
            ))}
          </section>
    );
  };
  const runSummary = (r, args) => { const res = chainForSheet(orderedRules(r, c, args.scope), c, args.eob); const m = res.steps.find((s2) => s2.r.isNew); return { res, variance: 0, args, eob: eobAtExpected(args.eob, res, c), text: `${m && m.met ? "Applied to" : "Did not apply to"} ${args.eob.kind === "custom" ? "your example" : args.eob.title}. Expected allowed ${fmt(res.final)}.` }; };
  const drvRule = drv ? rules.find((x) => x.id === drv.id) || cur : null;
  const drvSum = drv && c ? runSummary(drvRule, drv) : null;
  const SHOW_LIST = false; /* creating several provisions at once is not needed for now */
  const pxCols = (collapsed) => { const W = bodyRef.current ? bodyRef.current.clientWidth : 1200; const nW = !SHOW_LIST ? 0 : navOff ? 44 : 180, pW = panelW || 420; return collapsed ? `${SHOW_LIST ? "0px " : ""}0px ${W}px` : `${SHOW_LIST ? nW + "px " : ""}${Math.max(0, W - nW - pW)}px ${pW}px`; };
  /* Dry run from the top bar: opens the full view on this provision with the contract's example EOB (the CQ one for PT/OTA) */
  const startDry = () => {
    if (!c) { setTouched({ ...touched, [cur.id + "scope"]: true }); toast("Choose a contract in Scope to dry run this provision"); return; }
    const opts0 = eobOptionsFor(c, "sample"); const eob = (cur.calc.kind === "mod" && opts0.find((o) => o.cq)) || opts0[0];
    if (eob) openDrv({ scope: "all", eob, id: cur.id });
  };
  const openDrv = (args) => { if (drv) { setDrv(args); return; } setDrv(args); setPhase("collapse0"); requestAnimationFrame(() => requestAnimationFrame(() => setPhase("collapse"))); setTimeout(() => setPhase(null), 440); };
  const closeDrv = () => { if (seedDry && onExitDry) { onExitDry(); return; } if (phase) return; if (drv && drvSum) setLastRun({ ...lastRun, [drvRule.id]: { variance: 0, args: drvSum.args, text: drvSum.text } }); setPhase("expand0"); requestAnimationFrame(() => requestAnimationFrame(() => setPhase("expand1"))); setTimeout(() => { setDrv(null); setPhase(null); }, 420); };
  const cols = phase === "collapse" || phase === "expand0" ? pxCols(true) : phase === "expand1" || phase === "collapse0" ? pxCols(false) : drv && !seedDry ? "minmax(0,1fr)" : drv ? "minmax(0,1fr)" : [SHOW_LIST ? (navOff ? "44px" : navNow + "px") : null, "minmax(0,1fr)", panel ? panelW + "px" : null].filter(Boolean).join(" ");
  return (
    <div className="bd pb">
      <div className="bd-top pn">
        <div className="pn-l"><h1 className="bd-title pn-t">{step === "review" ? `Submit ${isProv ? "provisions" : "rules"}` : seedDry || drv ? <>Dry run <TestTip name={seedDry ? seed.rule.editOf : cur.title || (cur.editOf ? cur.editOf : "Untitled " + noun)} rule={drvRule || cur} contract={c} noun={noun} /></> : seed && seed.rule ? `Edit ${seed.rule.editOf}` : `Create New ${isProv ? "Provision" : "Rule"}`}</h1><button className="icon" aria-label="Copy link" title="Copy link" onClick={() => toast("Link copied")}><Link2 size={16} /></button></div>
        {(seedDry || drv) && <div className="pn-ctl"><button className="bd-rail-b" aria-label="Close the dry run" title="Close the dry run" onClick={closeDrv}><X size={18} /></button></div>}
        {!seedDry && !drv && <div className="pn-ctl">
          <StepJump steps={[{ k: "build", l: stepLabel, st: step === "build" ? "In progress" : "Done" }, { k: "review", l: "Submit", st: step === "review" ? "In progress" : "Pending" }]} current={step} onPick={(k) => (k === "review" ? goReview() : setStep("build"))} />
          <span className="pn-div" aria-hidden="true" />
          {step === "build" ? <DsBtn kind="destructive-tertiary" onClick={onCancel}>Cancel</DsBtn> : <DsBtn kind="tertiary" prefix={<ArrowLeft size={16} />} onClick={() => setStep("build")}>Back</DsBtn>}
          {step === "build" && isProv && <DsBtn kind="secondary" prefix={<Play size={15} />} onClick={startDry} title={c ? "Test this provision on a sample claim" : "Choose a contract in Scope to test"}>Dry run</DsBtn>}
          {step === "build" ? <DsBtn kind="primary" onClick={goReview} suffix={<ArrowRight size={16} />}>Continue</DsBtn>
            : <DsBtn kind="primary" onClick={submit} suffix={<Send size={15} />}>Submit ({rules.length})</DsBtn>}
        </div>}
      </div>
      <div ref={bodyRef} className={"bd-body pb-body" + (phase ? " anim" : "") + (phase === "collapse" || phase === "expand0" ? " folded" : "")} style={{ gridTemplateColumns: cols }}>
        {!SHOW_LIST || (drv && !phase) ? null : navOff ? (
          <nav className="bd-rail" aria-label={`New ${noun}s, collapsed`}><button type="button" className="bd-rail-b" aria-label={`Show the list of new ${noun}s`} title="Show the list" onClick={() => setNavOff(false)}><PanelLeftOpen size={18} /></button></nav>
        ) : (
          <nav className="bd-nav pb-nav" aria-label={`New ${noun}s`}>
            <PbResizer label="Resize the list" value={navNow} min={NAV_MIN} max={440} onChange={(v) => setNavW(v == null ? 300 : v)} />
            <div className="pb-nh"><span className="b">{isProv ? "Provisions" : "Rules"}</span><span className="grow" /><button type="button" className="bd-rail-b" aria-label="Collapse the list" title="Collapse the list" onClick={() => setNavOff(true)}><PanelLeftClose size={18} /></button></div>
            <p className="muted small pb-sub">{step === "review" ? `Select a ${noun} to see its preview. Go back to change one.` : `Add new ${noun}s, or select ${noun}s to edit variables. Submit for review when done.`}</p>
            {rules.map((r) => { const e = ruleErrors(r), on = r.id === cur.id; return (
              <div key={r.id} className={"pb-ni" + (on ? " on" : "")} onClick={() => setActive(r.id)}>
                <button type="button" className="pb-ni-t" aria-current={on ? "true" : undefined} onClick={() => { if (step === "review") { const el = document.getElementById("rv-" + r.id); if (el && el.scrollIntoView) el.scrollIntoView({ block: "start", behavior: "smooth" }); } else scrollTo(r.id); }}><b>{r.title || `Untitled ${noun}`}</b></button>
                {rules.length > 1 && step === "build" && <button type="button" className="icon" aria-label={"Remove " + (r.title || "untitled " + noun)} title="Remove" onClick={(ev) => { ev.stopPropagation(); remove(r.id); }}><X size={14} /></button>}
              </div>
            ); })}
            {step === "build" && <div className="clist-foot pb-foot"><button type="button" className="clist-add pb-add" onClick={add}><Plus size={16} />Add {isProv ? "provision" : "rule"}</button></div>}
          </nav>
        )}
        {drv && !phase ? null : step === "review" ? (
          <main className="bd-main pb-main">
            <div className="pb-rv-h"><h2 className="pb-rv-t">{rules.length} {rules.length === 1 ? noun : noun + "s"} to submit</h2><span className="muted">{isProv ? "Contract provisions" : typeLabel}</span></div>
            {rules.map((r) => {
              const rs = ruleSentence(r, contracts), rc = contracts.find((x) => x.id === r.scope), on = r.id === cur.id;
              const sub = r.submit || {};
              const setSub = (k) => (v) => setRules((all) => all.map((x) => (x.id === r.id ? { ...x, submit: { ...(x.submit || {}), [k]: v } } : x)));
              return (
                <section key={r.id} id={"rv-" + r.id} className={"bd-card pb-card pb-rv" + (on ? " act" : "")} onClick={(ev) => { if (!ev.target.closest("input, textarea, select, button")) setActive(r.id); }}>
                  <div className="pb-ch"><span className="pb-rv-name">{r.title || `Untitled ${noun}`}</span><span className="grow" /><Chip>{rs.kindLabel}</Chip>{r.priority !== "" && <Chip>Priority {r.priority}</Chip>}</div>
                  <div className="pb-in pb-rv-in">
                    
                    <div className="fxg">
                      <DsField label="Rollout cap (optional)" value={sub.cap || ""} onChange={setSub("cap")} helper="Leave blank to apply to all encounters" />
                      <DsField label="EOB / remittance (optional)" value={sub.claim || ""} onChange={setSub("claim")} placeholder={isProv && rc ? "835-910013" : ""} helper="The EOB or remittance to test this on, as in a dry run" />
                      <DsField wide label="Estimated remittances impacted (optional)" value={sub.est || ""} onChange={setSub("est")} helper="Rough estimate used to prioritize QA review" />
                    </div>
                  </div>
                </section>
              );
            })}
            <p className="muted small pb-terms">By clicking Submit, you agree to the <button className="link" onClick={() => toast("QA Review Terms are not part of this demo")}>QA Review Terms</button>.</p>
          </main>
        ) : (
          <main className="bd-main pb-main">
          {rules.map((r) => editorCard(r))}
        </main>
        )}
        {panel && (
          <aside className="bd-panel pb-panel" aria-label="Preview">
            {!drv && <PbResizer side="left" label="Resize the preview" value={panelW} min={320} max={760} onChange={(v) => setPanW(v)} />}
            <div className="bd-ph" hidden={!!(seedDry || drv)}>
              <div className="bd-tl" role="tablist">{(seedDry || drv ? [] : [["preview", "Preview"], ["json", "JSON"]]).map(([k, l]) => <button key={k} type="button" role="tab" aria-selected={panel === k} className={"bd-t" + (panel === k ? " on" : "")} onClick={() => { if (drv && k !== "test") closeDrv(); setPanel(k); }}>{l}</button>)}</div>
              <span className="grow" />{drv ? <button type="button" className="bd-rail-b" aria-label="Close the dry run" title="Close the dry run" onClick={closeDrv}><X size={18} /></button> : <button type="button" className="bd-rail-b" aria-label="Close the preview" title="Close the preview" onClick={() => { setLastTab(panel); setPanel(null); }}><X size={18} /></button>}
            </div>
            <div className="bd-pad">
              {panel === "preview" && !drv && (
                <div className="pv-card pv2">
                  <div className="pv2-top"><div className="pv2-ttl"><div className="pv2-eye">{isProv ? "Provision" : typeLabel}<span className="pv2-dot" />{sent.kindLabel}</div><div className="pv2-name">{cur.title || `Untitled ${noun}`}</div></div></div>
                  <div className="pv2-rule"><span className="pv2-k if"><ListFilter size={14} />If</span><span className="pv2-v">{sent.when}</span><span className="pv2-k then"><ArrowRight size={14} />Then</span><span className="pv2-v">{sent.then}</span></div>
                  {mx ? <div className="pv2-math"><div className="pv2-mh">How it's calculated</div><MathLead parts={mx.lead} ctx={{ contract: c }} /><div className="pv2-f">{fml(mx.f)}</div><div className="pv2-w">{String(mx.where).split(/,\s(?=[A-Z])/).map((w, k) => { const q = w.indexOf(" = "); return <span key={k} className="pv2-var">{q > 0 ? <><span className="muted">{w.slice(0, q)}</span><span className="b">{w.slice(q + 3)}</span></> : w}</span>; })}</div></div>
                    : <div className="pv2-nomath"><Info size={14} />{isProv ? (c ? "Enter a value to see the math." : "Choose a contract to see the math.") : "Billing rules change the claim payload, not the expected amount."}</div>}
                  
                </div>
              )}
              {panel === "json" && <pre className="pb-json">{json}</pre>}
              {drv && drvSum && (
                <div style={phase ? undefined : { gridTemplateColumns: calcW ? `300px minmax(240px,1fr) ${calcW}px` : "300px minmax(240px,1fr) minmax(240px,1fr)" }} className={"drs" + (phase === "collapse0" || phase === "expand1" ? " narrow" : "") + (phase === "collapse0" ? " entering" : "") + (phase === "expand0" || phase === "expand1" ? " leaving" : "")}>
                  <div className="drs-c drs-l"><DryRunLauncher key={"run" + drv.id} init={drv} rule={drvRule} contract={c} isProv={isProv} noun={noun} last={drvSum} onOpen={(args) => setDrv({ ...args, id: drv.id })} /></div>
                  <section className="drs-c drs-eob" aria-label="EOB">
                    <div className="drv-ph"><span className="b">EOB</span></div>
                    <div className="drv-pdf"><EobDoc eob={drvSum.eob} /></div>
                  </section>
                  <section ref={calcRef} className="drs-c drs-calc" aria-label="Calculation sheet"><PbResizer side="left" label="Resize the calculation sheet" value={calcW || calcMeasured || 535} min={360} max={1040} onChange={setCalcW} />
                    <div className="drv-ph"><span className="b">Calculation</span><AllocInfo gear /><span className="grow" /><DsBtn kind="secondary" prefix={<Download size={15} />} onClick={() => { downloadDryRunXlsx(drvSum.res, drvSum.eob, drvRule, c, drv.scope === "all" && sheetModel(drvSum.res).ran.length >= 2 ? chainForSheet(orderedRules(drvRule, c, "all").slice().reverse(), c, drv.eob).final : null); toast("Downloaded the Excel output"); }}>Download Excel</DsBtn></div>
                    <CalcBook key={drv.eob.id + drv.scope + JSON.stringify(drv.eob.lines.map((l) => [l.cpt, l.units]))} res={drvSum.res} rev={drv.scope === "all" && sheetModel(drvSum.res).ran.length >= 2 ? chainForSheet(orderedRules(drvRule, c, "all").slice().reverse(), c, drv.eob).final : null} />
                  </section>
                </div>
              )}
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}

/* ---------- Automations > Rules > Provisions > one provision: detail page (Air rule detail pattern) ---------- */
const PEOPLE = { MA: "Mia Alvarez", SY: "Sam Yoon", SP: "Sofia Park", RC: "Ravi Chandra", KS: "Kai Simmons", LR: "Lorenza Ramirez" };
function provVersion(t, c) {
  const am = (c.amendments || []).filter((a) => t.section && String(a.reason || "").includes("Section " + t.section));
  return { n: 1 + am.length, am };
}
function seedFromRow(row, contracts) {
  const c = contracts.find((x) => x.id === row.cid); if (!c) return null;
  const i = (c.terms || []).findIndex((x) => x.id === row.tid), t = c.terms[i];
  const tr = termAsRule(t, c, i);
  const calc = { kind: tr.calc.kind, value: String(tr.calc.value || "") };
  return { ...newRule("provisions", 0, true), title: provName(t, c), priority: String(row.pri == null ? 0 : row.pri), scope: c.id, reason: t.summary, explain: sentence(t.then || t.summary), conds: tr.conds.map((x) => ({ ...x })), calc, start: t.start || "", end: t.end || "", editOf: row.id, editTid: t.id };
}
function ProvisionDetail({ row, rows, contracts, statusOf, onStatus, notes = [], onNote, onNav, onEdit, onDryRun, onSetTermDates, toast }) {
  const c = contracts.find((x) => x.id === row.cid);
  const t = c ? (c.terms || []).find((x) => x.id === row.tid) : null;
  const [tab, setTab] = useState("content");
  const [open, setOpen] = useState({ description: true, structure: true, effective: true, activity: true });
  const [ctlOff, setCtlOff] = useState(false), [propOff, setPropOff] = useState(false);
  const [note, setNote] = useState("");
  const refs = { description: useRef(null), structure: useRef(null), effective: useRef(null), activity: useRef(null) };
  const idx = rows.findIndex((r) => r.id === row.id);
  const status = statusOf(row);
  if (!c || !t) return <div className="pad muted">This provision is a draft waiting for review. Its detail opens once QA approves it.</div>;
  const ver = provVersion(t, c), tr = termAsRule(t, c, 0);
  const mx = mathOf(c, t, null);
  const owner = PEOPLE[row.owner] || "Mia Alvarez";
  const created = c.original || c.uploaded || "2025";
  const act = [
    { who: owner, ini: row.owner, text: "created this provision", v: "Version 1", when: created },
    { sys: true, text: "activated this provision version", v: "Version 1", when: created },
    ...ver.am.map((a) => [{ who: "Lorenza Ramirez", ini: "LR", text: `updated this provision from amendment v${a.version}`, v: `Version ${ver.n} (latest)`, when: a.on }, { sys: true, text: "deactivated this provision version", v: "Version 1", when: a.on }, { sys: true, text: "activated this provision version", v: `Version ${ver.n}`, when: a.on }]).flat(),
    ...(t.start || t.end ? [{ who: "Lorenza Ramirez", ini: "LR", text: `set effective dates to ${ctDate(t.start || c.effectiveStart)} to ${ctDate(t.end || c.effectiveEnd)}`, when: "Today" }] : []),
    ...notes,
  ];
  const go = (k) => { setOpen((o) => ({ ...o, [k]: true })); setTimeout(() => refs[k].current && refs[k].current.scrollIntoView({ block: "start", behavior: "smooth" }), 30); };
  const sec = (k, title, children) => (
    <section ref={refs[k]} className="pdt-sec">
      <button type="button" className="pdt-sh" aria-expanded={open[k]} onClick={() => setOpen({ ...open, [k]: !open[k] })}><ChevronRight size={16} className={open[k] ? "rot" : ""} />{title}</button>
      {open[k] && <div className="pdt-sb">{children}</div>}
    </section>
  );
  const siblings = rows.filter((r) => r.cid === c.id).sort((a, b) => (a.pri ?? 99) - (b.pri ?? 99));
  return (
    <div className="pdt">
      <div className="pdt-top">
        <span className="pdt-id">{row.id} <span className="muted">(Version {ver.n})</span></span>
        <button className="icon" aria-label="Copy link" title="Copy link" onClick={() => toast("Link copied")}><Link2 size={16} /></button>
        <span className="grow" />
        <span className="muted">{idx + 1} / {rows.length}</span>
        <button className="icon" aria-label="Next provision" disabled={idx >= rows.length - 1} onClick={() => onNav(rows[idx + 1].id)}><ChevronDown size={18} /></button>
        <button className="icon" aria-label="Previous provision" disabled={idx <= 0} onClick={() => onNav(rows[idx - 1].id)}><ChevronUp size={18} /></button>
      </div>
      <div className="pdt-body" style={{ gridTemplateColumns: `${ctlOff ? "44px" : "260px"} minmax(0,1fr) ${propOff ? "44px" : "300px"}` }}>
        {ctlOff ? <nav className="bd-rail"><button className="bd-rail-b" aria-label="Show controls" onClick={() => setCtlOff(false)}><PanelLeftOpen size={18} /></button></nav> : (
          <nav className="pdt-ctl" aria-label="Controls">
            <div className="pdt-ph"><span className="b">Controls</span><span className="grow" /><button className="bd-rail-b" aria-label="Collapse controls" onClick={() => setCtlOff(true)}><PanelLeftClose size={18} /></button></div>
            <div className="bd-tl pdt-tabs" role="tablist">{[["content", "Content"], ["priority", "Priority"]].map(([k, l]) => <button key={k} role="tab" aria-selected={tab === k} className={"bd-t" + (tab === k ? " on" : "")} onClick={() => setTab(k)}>{l}</button>)}</div>
            {tab === "content" ? (
              <div className="pdt-nav">{[["description", "Description", FileText], ["structure", "Structure", Layers], ["effective", "Effective dates", CalendarDays], ["activity", "Activity", History]].map(([k, l, I]) => <button key={k} className="pdt-ni" onClick={() => go(k)}><I size={16} />{l}</button>)}</div>
            ) : (
              <div className="pdt-nav"><p className="muted small pdt-hint">Provisions on {c.number} run in this order.</p>{siblings.map((r) => <button key={r.id} className={"pdt-ni" + (r.id === row.id ? " on" : "")} onClick={() => onNav(r.id)}><span className="ch-pri">{r.pri ?? "-"}</span><span className="ellip">{r.name}</span></button>)}</div>
            )}
          </nav>
        )}
        <main className="pdt-main">
          <div className="pdt-ph"><span className="b">Provision Details</span><span className="grow" /><DsBtn kind="neutral" onClick={onEdit}>Edit</DsBtn><DsBtn kind="neutral" prefix={<Play size={14} />} onClick={onDryRun}>Dry Run</DsBtn></div>
          <div className="pdt-scroll">
            <div className="pdt-in">
              <h2 className="pdt-t">{row.name}</h2>
              {sec("description", "Description", <>
                <dl className="pdt-desc"><dt>Reason for the provision:</dt><dd>{t.section ? `Section ${t.section} of the ${c.masterPayer} agreement (${c.number}).` : `From the ${c.masterPayer} agreement.`}</dd><dt>Explanation of provision:</dt><dd>{t.summary}</dd></dl>
              </>)}
              {sec("structure", "Structure", <>
                <div className="st-blk">
                  <span className="st-chip trig"><LogIn size={14} />Trigger</span>
                  <div className="st-tx">A claim is created or submitted for {c.masterPayer} → provisions run in priority order to work out the expected allowed. When the remittance (835) posts, the paid amount is compared with it to flag underpayments.</div>
                </div>
                <div className="st-blk">
                  <div className="st-hd"><span className="st-chip"><ListFilter size={14} />Conditions: When</span><span className="grow" />{(t.source || t.page || t.section) && <button className="st-doc" aria-label="Show the clause in the contract" title={t.section ? "Section " + t.section : "Show the clause"} onClick={() => toast(t.section ? `Section ${t.section} of ${c.number}` : "Clause in the contract")}><FileText size={16} /></button>}</div>
                  <div className="st-pe"><span className="st-pek"><FileText size={14} />From the contract{t.section ? `, section ${t.section}` : ""}</span><div className="st-pet">{sentence(t.when || "Every claim on this contract")}.</div></div>
                  <div className="st-all"><span className="st-allk">{tr.match || "ALL"}</span><span className="muted">conditions are satisfied</span></div>
                  <div className="st-pills">{tr.conds.map((x, i) => <span key={i} className="st-pill"><ListFilter size={14} /><span className="ellip">{x.field}</span><span className="st-op">{x.op}</span><span className="st-v ellip">{x.value}</span></span>)}</div>
                </div>
                <div className="st-blk">
                  <div className="st-hd"><span className="st-chip"><Sigma size={14} />Calculation: Then</span></div>
                  <div className="st-pe"><span className="st-pek"><FileText size={14} />From the contract{t.section ? `, section ${t.section}` : ""}</span><div className="st-pet">{sentence(t.then || t.summary)}.</div></div>
                  <div className="st-pills">{(() => { const k = CALC_KINDS.find((x) => x[0] === tr.calc.kind); const v = tr.calc.kind === "carve2" ? "$250 + $100 / hour" : tr.calc.value; return <span className="st-pill"><Sigma size={14} /><span>{k ? k[1] : row.calcs[0].label}</span>{v !== "" && v != null && <><span className="st-op">{tr.calc.kind === "appeal" ? "of" : "at"}</span><span className="st-v">{k && k[2].startsWith("$") && typeof v === "number" ? "$" + v : v}{k && !k[2].startsWith("$") ? " " + k[2] : ""}</span></>}</span>; })()}</div>
                  {mx ? <div className="pv2-math"><div className="pv2-mh">How it's calculated</div><MathLead parts={mx.lead} ctx={{ contract: c }} /><div className="pv2-f">{fml(mx.f)}</div><div className="pv2-w">{String(mx.where).split(/,\s(?=[A-Z])/).map((w, k) => { const q = w.indexOf(" = "); return <span key={k} className="pv2-var">{q > 0 ? <><span className="muted">{w.slice(0, q)}</span><span className="b">{w.slice(q + 3)}</span></> : w}</span>; })}</div></div>
                  : <div className="pv2-nomath"><Info size={14} />No price math. This provision changes how claims are handled, not the expected amount.</div>}
                </div>
              </>)}
              {sec("effective", "Effective dates", <>
                <EffDates noLabel t={t} contract={c} onChange={(patch) => onSetTermDates(c.id, t.id, patch, row.name)} />
                <div className="muted small">{c.number} runs {ctDate(c.effectiveStart)} to {ctDate(c.effectiveEnd)}. Claims with a date of service outside these dates skip this provision.</div>
              </>)}
              {sec("activity", "Activity", <>
                <ol className="pdt-act">{act.map((a, i) => (
                  <li key={i}>{a.sys ? <span className="pdt-tog" aria-hidden="true" /> : <span className="avatar pdt-av">{a.ini || "LR"}</span>}
                    <span>{a.who && <b>{a.who} </b>}{a.text}{a.v && <> · <b>{a.v}</b></>} <span className="muted small">· {a.when}</span></span></li>
                ))}</ol>
                <div className="pdt-cm"><textarea rows={2} placeholder="Add a comment…" aria-label="Add a comment" value={note} onChange={(e) => setNote(e.target.value)} />
                  <button className="icon" aria-label="Post comment" disabled={!note.trim()} onClick={() => { onNote({ who: "Lorenza Ramirez", ini: "LR", text: `commented: "${note.trim()}"`, when: "Just now" }); setNote(""); }}><ArrowUp size={16} /></button></div>
              </>)}
            </div>
          </div>
        </main>
        {propOff ? <nav className="bd-rail pb-rrail"><button className="bd-rail-b" aria-label="Show properties" onClick={() => setPropOff(false)}><PanelRightOpen size={18} /></button></nav> : (
          <aside className="pdt-props" aria-label="Properties">
            <div className="pdt-ph"><span className="b">Properties</span><span className="grow" /><button className="bd-rail-b" aria-label="Collapse properties" onClick={() => setPropOff(true)}><PanelRightClose size={18} /></button></div>
            <dl className="pdt-pl">
              <dt>Provision ID</dt><dd>{row.id}</dd>
              <dt>Version ID</dt><dd>{(700000 + parseInt(row.id.replace(/\D/g, ""), 10) * 37 + ver.n).toString()}</dd>
              <dt>Priority</dt><dd><span className="rl-pri"><GripVertical size={12} />{row.pri ?? "-"}</span></dd>
              <dt>Scope</dt><dd><span className="rl-chip"><Building2 size={14} /><span className="ellip">{c.masterPayer}</span></span><div className="muted small">{c.number}</div></dd>
              <dt>Type</dt><dd><span className="rl-chip calc">{(() => { const k = row.calcs[0]; const I = k.icon; return <><I size={14} /><span className="ellip">{k.label}</span></>; })()}</span></dd>
              <dt>State</dt><dd><span className="rl-chip ok"><CheckCircle2 size={14} />Published</span></dd>
              <dt>Provision Status</dt><dd><label className={"pdt-st" + (status === "Active" ? " on" : "")}>{status === "Active" ? <Play size={12} /> : <Pause size={12} />}<select value={status} aria-label="Provision status" onChange={(e) => onStatus(e.target.value)}><option>Active</option><option>Inactive</option></select><ChevronDown size={14} /></label></dd>
              <dt>Effective</dt><dd>{ctDate(t.start || c.effectiveStart)} to {ctDate(t.end || c.effectiveEnd)}<div className="muted small">{t.start || t.end ? "Set on this provision" : "Contract dates"}</div></dd>
              <dt>Rollout Cap</dt><dd><span className="rl-chip"><Gauge size={14} />Fully Released</span></dd>
            </dl>
            <div className="pdt-last"><dt>Last Updated</dt><dd>{ver.am.length ? `${ver.am[ver.am.length - 1].on} by Lorenza Ramirez` : `${created} by ${owner}`}</dd></div>
          </aside>
        )}
      </div>
    </div>
  );
}

function RuleListPage({ type, contracts, toast, onNew, drafts = [], onSetTermDates, onOpenRow, statusMap = {}, hits = {}, onApprove, ruleOn, onReorder }) {
  const [dragRow, setDragRow] = useState(null), [overRow, setOverRow] = useState(null);
  const isProv = type === "provisions";
  const base = (isProv ? provRows(contracts, ruleOn) : type === "Billing" ? BILLING_RULES : []).map((r) => (statusMap[r.id] ? { ...r, status: statusMap[r.id] } : r));
  const all = [...drafts, ...base];
  const [tab, setTab] = useState(isProv ? "all" : "active");
  const [q, setQ] = useState(""); const [searchOn, setSearchOn] = useState(false);
  const [sel, setSel] = useState({});
  let rows = all.filter((r) => (tab === "active" ? r.status === "Active" : tab === "drafts" ? r.state === "Draft" || r.state === "Requested" : true));
  if (q) rows = rows.filter((r) => `${r.id} ${r.name} ${r.scope} ${r.summary}`.toLowerCase().includes(q.toLowerCase()));
  /* ordered by priority (lowest runs first); provisions without a run order go last; ties keep contract order */
  if (isProv) rows = rows.map((r, k) => ({ r, k })).sort((a, b) => (a.r.pri ?? 999) - (b.r.pri ?? 999) || a.k - b.k).map((x) => x.r);
  const nDraft = all.filter((r) => r.state === "Draft" || r.state === "Requested").length, nAct = all.filter((r) => r.status === "Active").length;
  const noun = isProv ? "Provisions" : "Rules";
  const tabs = [["all", `All ${noun}` + (isProv ? ` (${all.length})` : "")], ["active", `Active ${noun}` + (isProv ? "" : ` (${nAct})`)], ["drafts", "Drafts" + (nDraft ? ` (${nDraft})` : "")]];
  const nSel = rows.filter((r) => sel[r.id]).length, allOn = rows.length > 0 && nSel === rows.length;
  return (
    <div className="au rl">
      <div className="au-top rl-top">
        <div className="tabs" role="tablist">{tabs.map(([k, l]) => <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>{l}</button>)}</div>
        <span className="grow" />
        {searchOn ? <label className="sf rl-sf"><input autoFocus placeholder={"Search " + noun.toLowerCase()} aria-label={"Search " + noun.toLowerCase()} value={q} onChange={(e) => setQ(e.target.value)} onBlur={() => { if (!q) setSearchOn(false); }} /><Search size={16} /></label>
          : <button className="icon" aria-label={"Search " + noun.toLowerCase()} onClick={() => setSearchOn(true)}><Search size={18} /></button>}
        {rows.length > 0 && <button className="btn rl-sec" onClick={() => { downloadProvisionRowsXlsx(rows, isProv ? "provisions.xlsx" : slug(type) + "_rules.xlsx"); toast(`Exported ${rows.length} ${noun.toLowerCase()}`); }}><Download size={14} />Export</button>}
        <button className="btn primary au-new" onClick={onNew}><Plus size={16} />New {isProv ? "Provision" : "Rule"}</button>
      </div>
      <div className="rl-bar"><button className="btn rl-pill" onClick={() => toast("Filters are not part of this demo")}><ListFilter size={14} />Filter</button><span className="grow" /><button className="btn rl-pill" onClick={() => toast("Display options are not part of this demo")}><SlidersHorizontal size={14} />Display</button></div>
      {all.length === 0 ? <div className="empty rl-empty">The rules in {type} are not part of this demo. Billing and Contract provisions have sample rules.</div> : (
        <div className="tblwrap fill rl-tw">
          <table className="gtbl rlt">
            <thead><tr>
              <th className="sel"><input type="checkbox" aria-label="Select all" checked={allOn} ref={(el) => { if (el) el.indeterminate = nSel > 0 && !allOn; }} onChange={() => setSel(allOn ? {} : Object.fromEntries(rows.map((r) => [r.id, true])))} /></th>
              <th className="rl-rad" aria-label="Run" /><th className="rl-prih"><span className="th-sort">Priority<ArrowUp size={12} aria-hidden="true" /></span></th><th>ID</th><th>Scope</th><th>State</th><th>Status</th><th>Name</th><th>{isProv ? "Calculations" : "Actions"}</th>{isProv && <th className="r" title="Claims this provision ran on: its conditions matched and the date of service was inside its dates">Claims affected</th>}{isProv && <th>Effective</th>}{isProv && <th>Summary</th>}<th aria-label="Owner" />
            </tr></thead>
            <tbody>
              {rows.map((r) => { const SI = r.scopeIcon; return (
                <tr key={r.id} className={"rl-row" + (dragRow && dragRow.id === r.id ? " dragging" : "") + (overRow === r.id ? " dropto" : "")} onClick={() => (isProv && onOpenRow ? onOpenRow(r.id, rows) : toast("Rule details are not part of this demo"))}
                  draggable={!!(isProv && r.cid && r.pri != null)}
                  onDragStart={isProv && r.cid && r.pri != null ? (e) => { setDragRow(r); e.dataTransfer.effectAllowed = "move"; try { e.dataTransfer.setData("text/plain", r.id); } catch (x) {} } : undefined}
                  onDragOver={(e) => { if (dragRow && dragRow.id !== r.id && dragRow.cid === r.cid && r.pri != null) { e.preventDefault(); setOverRow(r.id); } }}
                  onDragLeave={() => setOverRow(null)}
                  onDrop={(e) => { if (!dragRow || dragRow.cid !== r.cid || r.pri == null) return; e.preventDefault(); const c = contracts.find((x) => x.id === r.cid); const order = pricingOrder(c).map((t) => t.id); const from = order.indexOf(dragRow.tid), to = order.indexOf(r.tid); const ids = order.filter((x) => x !== dragRow.tid); ids.splice(ids.indexOf(r.tid) + (from < to ? 1 : 0), 0, dragRow.tid); onReorder && onReorder(r.cid, ids); setDragRow(null); setOverRow(null); }}
                  onDragEnd={() => { setDragRow(null); setOverRow(null); }}>
                  <td className="sel" onClick={(e) => e.stopPropagation()}><input type="checkbox" aria-label={"Select " + r.id} checked={!!sel[r.id]} onChange={(e) => setSel({ ...sel, [r.id]: e.target.checked })} /></td>
                  <td className="rl-rad"><Circle size={16} className="muted" /></td>
                  <td>{r.pri == null ? <span className="muted small" title="Does not change the amount, so it has no run order">-</span> : <span className={"rl-pri" + (isProv && r.cid ? " drag" : "")} title={isProv && r.cid ? "Drag onto another provision of the same contract to change the run order" : undefined}><GripVertical size={12} />{r.pri}</span>}</td>
                  <td className="nowrap">{r.id}</td>
                  <td><span className="rl-chip" title={r.contract ? `${r.scope}, ${r.contract}` : r.scope}><SI size={14} /><span className="ellip">{r.scope}</span></span></td>
                  <td><span className={"rl-chip" + (r.state === "Requested" ? " req" : r.state === "Draft" ? "" : " ok")}>{r.state === "Passed" ? <CheckCircle2 size={14} /> : r.state === "Draft" ? <Clock size={14} /> : r.state === "Requested" ? <Send size={14} /> : <Upload size={14} />}{r.state}</span></td>
                  <td><span className={"rl-chip" + (r.status === "Active" ? " ok" : r.status === "Inactive" ? " off" : "")}>{r.status === "Active" ? <Play size={12} /> : r.status === "Inactive" ? <Pause size={12} /> : <FileText size={12} />}{r.status}</span></td>
                  <td className="rl-name"><span className="ellip" title={r.name}>{r.name}</span></td>
                  <td><span className="row gap nowrap">{r.calcs.map((cl, k) => { const CI = cl.icon; return <span key={k} className="rl-chip calc" title={cl.label}><CI size={14} /><span className="ellip">{cl.label}</span></span>; })}{r.more > 0 && <span className="rl-more">+{r.more}</span>}</span></td>
                  {isProv && <td className="r">{r.tid ? (hits[r.tid] ? hits[r.tid].toLocaleString() : <span className="muted">0</span>) : r.state === "Requested" ? <button className="link small" onClick={(e) => { e.stopPropagation(); onApprove && onApprove(r.id); }}>Approve</button> : ""}</td>}
                  {isProv && <td className="ec rl-eff" onClick={(e) => e.stopPropagation()}>{r.cid ? (
                    <span className="rl-effc">
                      <SheetCell type="date" value={r.start || r.cStart || ""} check={(v) => effErr(v, r.end || r.cEnd, { effectiveStart: r.cStart, effectiveEnd: r.cEnd })} onSave={(v) => onSetTermDates && onSetTermDates(r.cid, r.tid, { start: v === r.cStart ? "" : v }, r.name)} display={<span className={r.start ? "b" : ""}>{ctDate(r.start || r.cStart) || "n/a"}</span>} />
                      <span className="muted">to</span>
                      <SheetCell type="date" value={r.end || r.cEnd || ""} check={(v) => effErr(r.start || r.cStart, v, { effectiveStart: r.cStart, effectiveEnd: r.cEnd })} onSave={(v) => onSetTermDates && onSetTermDates(r.cid, r.tid, { end: v === r.cEnd ? "" : v }, r.name)} display={<span className={r.end ? "b" : ""}>{ctDate(r.end || r.cEnd) || "n/a"}</span>} />
                    </span>) : <span className="muted small">{r.start || r.end ? `${ctDate(r.start) || "Contract"} to ${ctDate(r.end) || "contract"}` : "Contract dates"}</span>}</td>}
                  {isProv && <td className="rl-sum"><span className="ellip" title={r.summary}>{r.summary}</span></td>}
                  <td>{r.owner ? <span className="avatar rl-av">{r.owner}</span> : <span className="muted">-</span>}</td>
                </tr>
              ); })}
              {!rows.length && <tr><td colSpan={isProv ? 13 : 10} className="empty">No {noun.toLowerCase()} here.</td></tr>}
            </tbody>
          </table>
        </div>
      )}
      <BulkActionsBar count={nSel} onDeselect={() => setSel({})} icons={[{ label: `Export selected ${noun.toLowerCase()} (Excel)`, Icon: FileSpreadsheet, onClick: () => { const pick = rows.filter((r) => sel[r.id]); downloadProvisionRowsXlsx(pick, isProv ? "provisions_selected.xlsx" : slug(type) + "_rules_selected.xlsx"); toast(`Exported ${pick.length} ${pick.length === 1 ? noun.toLowerCase().replace(/s$/, "") : noun.toLowerCase()}`); } }]} />
    </div>
  );
}

function AutomationsPage({ contracts, toast, onOpenProvisions, onOpenType }) {
  const terms = allProvTerms(contracts);
  const byType = Object.fromEntries(PROV_TYPES.map((p) => [p.k, terms.filter((x) => provTypeOf(x.t) === p.k)]));
  const provItems = [{ icon: Sigma, t: "Contract provisions", n: terms.length, d: "Payer contract provisions (base fee schedules, daily caps, MPPR, modifier reductions, and escalators) powering Expected Allowed.", go: () => onOpenProvisions() }];
  const sections = [{ h: "Provisions", prov: true, items: provItems }, ...RULE_SECTIONS];
  const [open, setOpen] = useState({ Provisions: true });
  const provN = terms.length;
  const kpis = [[1682 + provN, "Active rules"], [19 + 1, "Rule types"], [3, "Drafts in review", true], [0, "Drafts"]];
  return (
    <div className="au">
      <div className="au-top">
        <div className="au-tabs" role="tablist">
          <button role="tab" aria-selected={false} onClick={() => toast("Workflows are not part of this demo")}>Workflows</button>
          <button role="tab" aria-selected={true} className="on">Rules</button>
        </div>
        <span className="grow" />
        <button className="btn primary au-new" onClick={() => onOpenType("new:Billing")}><Plus size={16} />New Rule</button>
      </div>
      <div className="au-body">
        <div className="au-kpis">
          {kpis.map(([n, l, review]) => (
            <div key={l} className="au-kpi"><div className="au-kn"><span className="au-num">{n}</span><span className="au-kl">{l}</span></div>{review && <span className="au-wait"><Eye size={14} />Waiting for review</span>}</div>
          ))}
        </div>
        {sections.map((sec) => {
          const isOpen = !!open[sec.h];
          const total = sec.items.reduce((s2, it) => s2 + it.n, 0);
          return (
            <section key={sec.h} className="au-sec" aria-label={sec.h}>
              <button className="au-h" aria-expanded={isOpen} onClick={() => setOpen((o) => ({ ...o, [sec.h]: !isOpen }))}>
                {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}<span>{sec.h}</span>
                <span className="au-hn">{sec.items.length} type{sec.items.length === 1 ? "" : "s"} · {total} rule{total === 1 ? "" : "s"}</span>
                
              </button>
              {isOpen && (
                <div className="au-grid">
                  {sec.items.map((it) => { const I = it.icon; return (
                    <button key={it.t} className="au-card" onClick={() => (it.go ? it.go() : onOpenType(it.t))}>
                      <span className="au-ic"><I size={18} /></span>
                      <span className="au-ct">{it.t} ({it.n})</span>
                      <span className="au-cd">{it.d}</span>
                      {it.sub != null && <span className="au-cs">{it.sub ? `On ${it.sub} contract${it.sub === 1 ? "" : "s"}` : "Not on any contract yet"}</span>}
                    </button>
                  ); })}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- Contract Management: Fee schedules ---------- */
function deriveSchedules(contracts) {
  const out = {};
  contracts.forEach((c) => {
    if (c.kind === "generic" || !c.feeSchedules) return;
    Object.entries(c.feeSchedules).forEach(([letter, amts]) => {
      if (!c.plans.some((p) => p.feeSchedule === letter)) return;
      const year = (c.effectiveStart || "").slice(0, 4);
      const name = letter === "C" ? "Medicare Physician Fee Schedule (national amounts)" : letter === "M" ? `${c.masterPayer} Medicaid fee schedule` : `${c.masterPayer} outpatient therapy fee schedule${year ? ", " + year : ""}`;
      const s = out[name] || (out[name] = { name, amounts: amts, usedBy: [], payer: letter === "C" ? "Medicare reference" : c.masterPayer, effective: c.effectiveStart || "", source: "contract" });
      if (!s.usedBy.includes(c.number)) s.usedBy.push(c.number);
    });
  });
  return Object.values(out);
}
const FEE_COLS = [["cpt", "CPT"], ["svc", "Service"], ["amt", "Fee schedule amount"], ["chg", "Charge master"], ["pct", "% of charge"], ["used", "Used by"]];
function FeeSchedulesPage({ contracts, schedules, rawContracts, onLoad }) {
  const [q, setQ] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState([]);
  const [cols, setCols] = useState(() => Object.fromEntries(FEE_COLS.map(([k]) => [k, true])));
  const [collapsed, setCollapsed] = useState({});
  const loaded = schedules.map((s) => ({ ...s, payer: "Loaded file", source: "file", usedBy: [...new Set(contracts.flatMap((c) => c.rows.filter((r) => r.basisResolved === s.name).map(() => c.number)))] }));
  const all = [...deriveSchedules(contracts), ...loaded];
  const missing = unresolvedBases(rawContracts, schedules);
  const opts = [["payer", "Source", [...new Set(all.map((s) => s.payer))].map((v) => [v, v])]];
  const list = all.filter((s) => filters.length === 0 || filters.some((f) => f.v === s.payer));
  const vcols = FEE_COLS.filter(([k]) => cols[k]);
  const rowsOf = (s) => CPT_LIST.filter((c) => s.amounts[c] != null).map((c) => ({ cpt: c, svc: CPT[c], amt: s.amounts[c], chg: CHARGE[c], pct: Math.round((s.amounts[c] / CHARGE[c]) * 100), used: s.usedBy.join(", ") || "Not used yet" })).filter((r) => !q || (r.cpt + r.svc + s.name).toLowerCase().includes(q.toLowerCase()));
  const groups = list.map((s) => ({ s, rows: rowsOf(s) })).filter((g) => g.rows.length);
  const cell = { cpt: (r) => r.cpt, svc: (r) => r.svc, amt: (r) => fmt(r.amt), chg: (r) => fmt(r.chg), pct: (r) => r.pct + "%", used: (r) => <Cut w={260}>{r.used}</Cut> };
  return (
    <div className="page fillpage tp">
      <TableHeaderBar title="Fee schedules" viewLabel={`All Fee schedules (${all.length})`} filterOn={showFilters} onFilter={() => setShowFilters(!showFilters)} config={<ColumnsConfig defs={FEE_COLS} cols={cols} setCols={setCols} />}
        action={<button className="btn primary" onClick={() => onLoad(null)}><Plus size={16} />Add Fee Schedule</button>} q={q} setQ={setQ} />
      {showFilters && <FilterRow opts={opts} filters={filters} setFilters={setFilters} onHide={() => setShowFilters(false)} />}
      {missing.map((m) => (
        <div key={m.basis} className="banner amber"><AlertTriangle size={16} /><span><b>{m.basis}</b> is not loaded. {m.rows} rate{m.rows > 1 ? "s" : ""} in {m.numbers.join(", ")} point{m.rows > 1 ? "" : "s"} at it, so expected allowed shows n/a.</span><button className="btn" onClick={() => onLoad(m.basis)}>Load it</button></div>
      ))}
      <div className="tblwrap fill">
        <table className="gtbl">
          <thead><tr>{vcols.map(([k, l]) => <th key={k} className={k === "amt" || k === "chg" || k === "pct" ? "r" : ""}>{l}</th>)}</tr></thead>
          <tbody>
            {groups.map(({ s, rows }) => (
              <React.Fragment key={s.name}>
                <tr className="grow2"><td colSpan={vcols.length}>
                  <div className="ginner">
                    <button className="gcol" aria-label={collapsed[s.name] ? "Expand group" : "Collapse group"} aria-expanded={!collapsed[s.name]} onClick={() => setCollapsed({ ...collapsed, [s.name]: !collapsed[s.name] })}>{collapsed[s.name] ? <ChevronDown size={18} /> : <ChevronUp size={18} />}</button>
                    <span className="gname">{s.name}</span>
                    <span className="ginfo">{rows.length} codes, {s.source === "file" ? `loaded from ${s.file}${s.effective ? ", effective " + fmtDate(s.effective) : ""}` : "from a contract"}, used by {s.usedBy.length} contract{s.usedBy.length === 1 ? "" : "s"}</span>
                    {s.source === "file" && <Chip tone="teal">Loaded file</Chip>}
                  </div>
                </td></tr>
                {!collapsed[s.name] && rows.map((r) => (
                  <tr key={s.name + r.cpt} className="drow">{vcols.map(([k]) => <td key={k} className={k === "amt" || k === "chg" || k === "pct" ? "r" : ""}>{cell[k](r)}</td>)}</tr>
                ))}
              </React.Fragment>
            ))}
            {!groups.length && <tr><td colSpan={vcols.length} className="empty">No fee schedules match.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ---------- Contract Management: Payer Hierarchy ---------- */
const HIER_COLS = [["payer", "Payer"], ["group", "Payer group"], ["plan", "Plan"], ["ptype", "Plan type"], ["contract", "Contract"], ["rates", "Rates"], ["method", "Payment method"]];
function PayerHierarchyPage({ contracts }) {
  const [q, setQ] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState([]);
  const [cols, setCols] = useState(() => Object.fromEntries(HIER_COLS.map(([k]) => [k, true])));
  const [collapsed, setCollapsed] = useState({});
  const flat = contracts.flatMap((c) => c.plans.map((p) => ({ master: c.masterPayer, payer: p.payer, group: p.payerGroup, plan: p.plan, ptype: p.planType || "n/a", contract: c.number, rates: c.rows.filter((r) => r.plan === p.plan).length, method: [...new Set(c.rows.filter((r) => r.plan === p.plan).map((r) => METHOD[r.method]))].join(", ") })));
  const opts = [["group", "Payer group", [...new Set(flat.map((r) => r.group))].map((v) => [v, v])]];
  const rows = flat.filter((r) => filters.length === 0 || filters.some((f) => f.v === r.group)).filter((r) => !q || (r.master + r.payer + r.plan + r.ptype + r.contract).toLowerCase().includes(q.toLowerCase()));
  const groups = []; rows.forEach((r) => { let g = groups.find((x) => x.name === r.master); if (!g) { g = { name: r.master, rows: [] }; groups.push(g); } g.rows.push(r); });
  groups.sort((a, b) => a.name.localeCompare(b.name));
  const vcols = HIER_COLS.filter(([k]) => cols[k]);
  const cell = { payer: (r) => r.payer, group: (r) => <Chip tone={toneOf(r.group)}>{r.group}</Chip>, plan: (r) => <span className="b">{r.plan}</span>, ptype: (r) => <Cut w={200}>{r.ptype}</Cut>, contract: (r) => r.contract, rates: (r) => r.rates, method: (r) => <Cut w={260}>{r.method}</Cut> };
  return (
    <div className="page fillpage tp">
      <TableHeaderBar title="Payer Hierarchy" viewLabel={`All Payers (${[...new Set(flat.map((r) => r.master))].length})`} filterOn={showFilters} onFilter={() => setShowFilters(!showFilters)} config={<ColumnsConfig defs={HIER_COLS} cols={cols} setCols={setCols} />} q={q} setQ={setQ} />
      {showFilters && <FilterRow opts={opts} filters={filters} setFilters={setFilters} onHide={() => setShowFilters(false)} />}
      <div className="tblwrap fill">
        <table className="gtbl">
          <thead><tr>{vcols.map(([k, l]) => <th key={k} className={k === "rates" ? "r" : ""}>{l}</th>)}</tr></thead>
          <tbody>
            {groups.map((g) => (
              <React.Fragment key={g.name}>
                <tr className="grow2"><td colSpan={vcols.length}>
                  <div className="ginner">
                    <button className="gcol" aria-label={collapsed[g.name] ? "Expand group" : "Collapse group"} aria-expanded={!collapsed[g.name]} onClick={() => setCollapsed({ ...collapsed, [g.name]: !collapsed[g.name] })}>{collapsed[g.name] ? <ChevronDown size={18} /> : <ChevronUp size={18} />}</button>
                    <span className="gname">{g.name}</span><span className="ginfo">Master payer, {g.rows.length} plan{g.rows.length === 1 ? "" : "s"}</span>
                  </div>
                </td></tr>
                {!collapsed[g.name] && g.rows.map((r, i) => <tr key={g.name + r.plan + i} className="drow">{vcols.map(([k]) => <td key={k} className={k === "rates" ? "r" : ""}>{cell[k](r)}</td>)}</tr>)}
              </React.Fragment>
            ))}
            {!groups.length && <tr><td colSpan={vcols.length} className="empty">No payers match.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ---------- Contract Management: Documents ---------- */
const DOC_COLS = [["file", "File"], ["contract", "Contract"], ["payer", "Master payer"], ["pages", "Pages"], ["term", "Effective"], ["uploaded", "Uploaded"], ["qa", "QA"]];
function DocumentsPage({ contracts, openDoc, onUpload }) {
  const [q, setQ] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState([]);
  const [cols, setCols] = useState(() => Object.fromEntries(DOC_COLS.map(([k]) => [k, true])));
  const opts = [["payer", "Master payer", [...new Set(contracts.map((c) => c.masterPayer))].map((v) => [v, v])]];
  const rows = [...contracts].sort((a, b) => a.masterPayer.localeCompare(b.masterPayer)).filter((c) => filters.length === 0 || filters.some((f) => f.v === c.masterPayer)).filter((c) => !q || (c.file + c.number + c.masterPayer).toLowerCase().includes(q.toLowerCase()));
  const vcols = DOC_COLS.filter(([k]) => cols[k]);
  const cell = {
    file: (c) => <span className="b"><FileText size={14} className="inl" /><Cut w={300}>{c.file}</Cut></span>, contract: (c) => c.number, payer: (c) => c.masterPayer, pages: (c) => (c.pages || "n/a"),
    term: (c) => <span className="nowrap">{c.effectiveStart ? fmtDate(c.effectiveStart) + (c.effectiveEnd ? " to " + fmtDate(c.effectiveEnd) : "") : "n/a"}</span>, uploaded: (c) => c.uploaded, qa: () => <Chip tone="moss"><Check size={12} />Verified</Chip>,
  };
  return (
    <div className="page fillpage tp">
      <TableHeaderBar title="Documents" viewLabel={`All Documents (${contracts.length})`} filterOn={showFilters} onFilter={() => setShowFilters(!showFilters)} config={<ColumnsConfig defs={DOC_COLS} cols={cols} setCols={setCols} />}
        action={<button className="btn primary" onClick={() => onUpload("pdf")}><Plus size={16} />Add Contract</button>} q={q} setQ={setQ} />
      {showFilters && <FilterRow opts={opts} filters={filters} setFilters={setFilters} onHide={() => setShowFilters(false)} />}
      <div className="tblwrap fill">
        <table className="gtbl">
          <thead><tr>{vcols.map(([k, l]) => <th key={k} className={k === "pages" ? "r" : ""}>{l}</th>)}</tr></thead>
          <tbody>
            {rows.map((c) => (
              <tr key={c.id} className="drow clickrow" onClick={() => openDoc(c.id, null)}>
                {vcols.map(([k]) => <td key={k} className={k === "pages" ? "r" : ""}>{cell[k](c)}</td>)}
              </tr>
            ))}
            {!rows.length && <tr><td colSpan={vcols.length} className="empty">No documents match.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}


function ExpectedDrawer({ row, contract, ruleOn, setRuleOn, onClose, openDoc, claims }) {
  const [year, setYear] = useState("2026-08-14");
  const [cq, setCq] = useState(false);
  const r = calcUnit(row, contract, year, ruleOn, cq);
  const used = claims.filter((c) => c.contractId === contract.id && c.planKey && row.plan.toLowerCase().includes(c.planKey));
  const under = used.filter((c) => c.status === "underpaid");
  return (
    <div className="drawer" role="dialog" aria-label="Expected allowed calculation">
      <div className="drawer-head"><div><div className="crumb">Expected allowed</div><div className="h2">{contract.kind === "generic" ? row.svc : row.plan + ", " + (row.cpt === "All PT codes" ? "all PT codes" : "CPT " + row.cpt)}</div>
        <div className="muted">{row.payer}. {contract.kind === "generic" ? row.plan + (row.year ? ", year " + row.year : "") : row.cpt !== "All PT codes" && CPT[row.cpt]}</div></div><button className="icon" onClick={onClose} aria-label="Close"><X size={18} /></button></div>
      <div className="drawer-body">
        <div className="whatif" style={contract.kind === "generic" ? { display: "none" } : undefined}>
          <div><div className="k">Date of service</div>
            <div className="seg"><button className={year < "2026" ? "on" : ""} onClick={() => setYear("2025-08-14")}>2025</button><button className={year >= "2026" ? "on" : ""} onClick={() => setYear("2026-08-14")}>2026</button></div></div>
          <div><div className="k">Delivered by</div>
            <div className="seg"><button className={!cq ? "on" : ""} onClick={() => setCq(false)}>PT</button><button className={cq ? "on" : ""} onClick={() => setCq(true)}>PTA (CQ)</button></div></div>
        </div>
        <div className="chain">
          {r.steps.map((s, i) => (
            <div key={i} className={"node" + (s.rule ? " rule" : "") + (s.rule && !s.active ? " off" : "")}>
              <div className="node-main"><div className="b">{s.label}</div><div className="muted">{s.note}</div></div>
              {s.rule && <Chip tone={s.active && !s.draft ? "moss" : "grey"}>{s.active ? (s.draft ? "Draft rule" : "Rule on") : "Rule off"}</Chip>}
              <div className="node-v">{fmt(s.value)}</div>
            </div>
          ))}
          <div className="node total"><div className="node-main"><div className="b">Expected allowed</div><div className="muted">{unitSuffix(row)}</div></div><div className="node-v">{fmt(r.amount)}</div></div>
        </div>
        <div className="note"><Info size={14} /><span>Each step is a rule that runs when a payment posts. Rules are managed in the table settings, behind the gear icon above the contracts table.</span></div>
        <div className="impact" style={contract.kind === "generic" ? { display: "none" } : undefined}>
          <div><div className="kv">{used.length}</div><div className="kl">claims use this plan</div></div>
          <div><div className="kv">{under.length}</div><div className="kl">underpaid against it</div></div>
          <div><div className="kv">{fmt(under.reduce((s, c) => s + c.variance, 0))}</div><div className="kl">variance found</div></div>
        </div>
        {row.source && (contract.id === "cascadia" || contract.bytes) && <button className="btn" onClick={() => openDoc(contract.id, row.source, row.page)}><FileText size={14} />Show source in contract</button>}
      </div>
    </div>
  );
}

function DocModal({ doc, contracts, onClose }) {
  const c = contracts.find((x) => x.id === doc.id);
  const view = usePdfView(c && c.bytes);
  const hit = useMemo(() => (view.status === "ready" && doc.hl ? findInIndex(view.index, doc.hl, 0, doc.page) || findInIndex(view.index, firstWords(doc.hl, 4), 0, doc.page) : null), [view, doc]);
  const rects = useMemo(() => rectsFromHits([], hit), [hit]);
  const marks = doc.hl ? computeMarks(CONTRACT_TEXT, [doc.hl]) : [];
  return (
    <div className="modal" role="dialog" aria-modal="true">
      <div className="modal-card doc">
        <div className="modal-head"><div><div className="h2">{c ? c.file : "Contract"}</div><div className="muted">{c ? c.masterPayer : ""}</div></div><button className="icon" onClick={onClose} aria-label="Close"><X size={18} /></button></div>
        <div className="docbody">
          {view.status === "ready" ? <PdfPane pdf={view.pdf} index={view.index} rectsByPage={rects} focusPage={hit ? hit.page : null} nonce={1} zoom={100} />
            : view.status === "loading" ? <div className="docscroll"><div className="paper pdfcard"><Loader2 size={22} className="spin" /><div className="muted">Opening the document</div></div></div>
            : doc.id === "cascadia" ? <DocPane text={CONTRACT_TEXT} marks={marks} activeIdx={0} title={c ? c.file : ""} />
            : <div className="docscroll"><div className="paper pdfcard"><FileText size={28} /><div className="b">{c ? c.file : ""}</div><div className="muted">The stored PDF opens here in the product. This prototype keeps documents you upload during the session.</div></div></div>}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   Claims
   ============================================================ */
const statusChip = (d) => {
  if (d.appeal) return <Chip tone={d.appeal.status === "Won" ? "moss" : d.appeal.status === "Denied" ? "rust" : "navy"}>{d.appeal.status === "Submitted" ? "Appeal submitted" : d.appeal.status === "Won" ? "Recovered" : "Appeal denied"}</Chip>;
  if (d.status === "no_contract") return <Chip tone="grey">No contract on file</Chip>;
  if (d.status === "underpaid") return <Chip tone="rust">Underpaid</Chip>;
  return <Chip tone="grey">Paid as expected</Chip>;
};

/* ============================================================
   Claims: same structure as the current Claims page, with Underpayments as a custom view
   ============================================================ */
const CL_COLS = [["id", "Claim ID", 112], ["status", "Status", 168], ["tis", "Time in Status", 118], ["stage", "Stage", 118], ["patient", "Patient", 150], ["provider", "Provider", 150], ["dos", "Date of Service", 138], ["ins", "Insurances", 218],
  ["expected", "Expected", 92], ["paid", "Paid (835)", 92], ["variance", "Variance", 92], ["recover", "Recoverability", 168], ["by", "Appeal by", 92], ["asg", "Assignee", 84]];
const CL_DEFAULT = ["id", "status", "tis", "stage", "patient", "provider", "dos", "ins", "asg"];
const CL_UNDER = ["id", "status", "patient", "provider", "dos", "ins", "expected", "paid", "variance", "recover", "by", "asg"];
const CL_SORT = { dos: "Date of Service", recover: "Recoverability", variance: "Variance", tis: "Time in Status", id: "Claim ID" };
const CL_METHOD = { "Cascadia Mutual Health": "WAYSTAR", "Summit Care Alliance": "FAX", "Keystone Health Partners": "PORTAL" };
function claimStatus(d) {
  if (d.appeal) return { key: "appealed", label: "Appealed", Icon: ArrowLeftRight, workable: d.appeal.status !== "Won" };
  if (d.status === "underpaid") return { key: "underpaid", label: "Underpaid", Icon: TrendingDown, workable: true };
  return { key: "paid", label: "Paid", Icon: CheckCircle2, workable: false };
}
function nextStep(d, st) {
  if (st.key === "underpaid") return d.daysLeft < 0 ? "Appeal window closed" : d.pattern === "escalator" ? "Appeal: contract escalator not applied" : d.pattern === "pta" ? "Appeal: PTA rate reduced" : SCEN_PATTERN[d.pattern] ? "Appeal: " + SCEN_PATTERN[d.pattern].short.toLowerCase() : "Review payer edit (CO-97)";
  if (st.key === "paid" && d.status === "no_contract") return "Check this payment against a contract";
  if (st.key === "appealed") return d.appeal.status === "Won" ? "Post recovered payment" : d.appeal.status === "Denied" ? "Review the denial" : "Waiting on payer response";
  return "No action needed";
}
const StatusPill = ({ st }) => { const I = st.Icon; return <span className={"pill st-" + st.key}><I size={16} />{st.label}</span>; };
const Ring = ({ n }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6" fill="none" stroke="#d6d6d6" strokeWidth="2" /><circle cx="8" cy="8" r="6" fill="none" stroke="#2b5fd9" strokeWidth="2" strokeDasharray={`${(n / 4) * 37.7} 37.7`} transform="rotate(-90 8 8)" strokeLinecap="round" /></svg>
);
const CL_BUILTIN = ["all", "workable", "mine"];
const DEFAULT_VIEWS = [
  { id: "cv-under", name: "Underpayments", filters: [{ k: "status", op: "in", vals: ["Underpaid"] }], grouping: "status", cols: CL_UNDER, sort: { k: "recover", dir: -1 } },
  { id: "cv-appeals", name: "Appeals", filters: [{ k: "status", op: "in", vals: ["Appealed"] }], grouping: "status", cols: ["id", "status", "tis", "stage", "patient", "provider", "dos", "ins", "variance", "asg"], sort: { k: "dos", dir: -1 } },
];
const CL_UNDER_COLS = ["expected", "paid", "variance", "recover", "by"];
const colsToMap = (arr) => Object.fromEntries(CL_COLS.map(([k]) => [k, arr.includes(k)]));
function ClaimsPage({ claims, view, setView, sel, setSel, setOpenClaim, startAppeal, loaded, goLoad, onAssign, toast, onAnalytics, customViews, onSaveView, onUpdateView, onDeleteView, preset, onPresetUsed }) {
  const custom = customViews.find((v) => v.id === view) || null;
  const kind = custom ? view : CL_BUILTIN.includes(view) ? view : "workable";
  const cfgOf = (v) => { const c = customViews.find((x) => x.id === v); return c ? { filters: [], grouping: c.grouping, cols: c.cols, sort: c.sort } : { filters: [], grouping: "status", cols: CL_DEFAULT, sort: { k: "dos", dir: -1 } }; };
  const baseFilters = custom ? custom.filters : [];
  const init = cfgOf(kind);
  const [filters, setFilters] = useState(init.filters);
  const [fOpen, setFOpen] = useState(false);
  const [dOpen, setDOpen] = useState(false);
  const [openChip, setOpenChip] = useState(null);
  const [naming, setNaming] = useState(false);
  const [saveName, setSaveName] = useState("");
  const [grouping, setGrouping] = useState(init.grouping);
  const [cols, setCols] = useState(() => colsToMap(init.cols));
  const [collapsed, setCollapsed] = useState({});
  const [limits, setLimits] = useState({});
  const [sort, setSort] = useState(init.sort);
  const fRef = usePop(fOpen, () => setFOpen(false)), dRef = usePop(dOpen, () => setDOpen(false)), cRef = usePop(!!openChip, () => setOpenChip(null));
  useEffect(() => { if (preset) { const m = {}; preset.filters.forEach((f) => { (m[f.k] = m[f.k] || { k: f.k, op: "in", vals: [] }).vals.push(f.v); }); setFilters(Object.values(m)); setCollapsed({}); onPresetUsed(); } }, [preset]);
  const prev = useRef(kind);
  useEffect(() => {
    if (prev.current === kind) return;
    prev.current = kind;
    const c = cfgOf(kind); setFilters(c.filters); setGrouping(c.grouping); setCols(colsToMap(c.cols)); setSort(c.sort); setCollapsed({}); setSel([]); setNaming(false); setOpenChip(null);
  }, [kind]);

  const all = useMemo(() => claims.map((d) => { const st = claimStatus(d); return { d, st, ins: (d.plan.toLowerCase().includes(d.master.split(" ")[0].toLowerCase()) ? d.plan : d.master.split(" ")[0] + " " + d.plan).toUpperCase(), next: nextStep(d, st), method: CL_METHOD[d.master] || "PORTAL", stage: d.appeal ? (d.appeal.status === "Won" ? { label: "Closed", n: 4 } : { label: "Appeal", n: 2 }) : st.key === "paid" ? { label: "Closed", n: 4 } : { label: "Payer 1", n: 1 }, tis: daysBetween(d.appeal ? d.appeal.on : d.remitDate, TODAY) }; }), [claims]);
  const inView = (x) => (kind === "workable" ? x.st.workable : kind === "mine" ? x.d.assignee === "LR" : true);
  const base = all.filter(inView);
  const allFilters = [...baseFilters, ...filters];
  const matchF = (k, v, x) => (k === "status" ? x.st.label === v : k === "payer" ? x.d.master === v : k === "facility" ? x.d.facility === v : k === "group" ? x.d.group === v : x.next === v);
  const passF = (f, x) => { if (!f.vals.length) return true; const hit = f.vals.some((v) => matchF(f.k, v, x)); return f.op === "out" ? !hit : hit; };
  const items = base.filter((x) => allFilters.every((f) => passF(f, x)));
  const underMode = allFilters.some((f) => f.k === "status" && f.op !== "out" && f.vals.includes("Underpaid"));
  const FLABEL = { status: "Claim Status", payer: "Payer", group: "Payer group", facility: "Facility", next: "Next step" };
  const fopts = [["status", [...new Set(all.map((x) => x.st.label))]], ["payer", [...new Set(all.map((x) => x.d.master))]], ["group", [...new Set(all.map((x) => x.d.group))]], ["facility", [...new Set(all.map((x) => x.d.facility))]], ["next", [...new Set(all.map((x) => x.next))]]];
  const setChip = (k, patch) => setFilters(filters.map((f) => (f.k === k ? { ...f, ...patch } : f)));
  const addField = (k) => { setFilters([...filters, { k, op: "in", vals: [] }]); setFOpen(false); setOpenChip({ k, kind: "val" }); };
  const sortVal = (x) => (sort.k === "dos" ? x.d.dos : sort.k === "recover" ? x.d.recover : sort.k === "variance" ? x.d.variance : sort.k === "tis" ? x.tis : x.d.id);
  const sorted = [...items].sort((a, b) => (sortVal(a) < sortVal(b) ? -1 : sortVal(a) > sortVal(b) ? 1 : 0) * sort.dir);
  const amountOf = (x) => (underMode ? x.d.variance : x.d.billed);
  const groups = [];
  if (grouping === "none") groups.push({ key: "all", head: null, items: sorted });
  else sorted.forEach((x) => {
    const key = grouping === "payer" ? x.d.master : [x.st.key, x.ins, x.next, x.method].join("|");
    let g = groups.find((y) => y.key === key);
    if (!g) { g = { key, head: x, items: [] }; groups.push(g); }
    g.items.push(x);
  });
  groups.forEach((g) => { g.amount = r2(g.items.reduce((s, x) => s + amountOf(x), 0)); g.rec = g.items.reduce((s, x) => s + (x.d.recover || 0), 0); });
  groups.sort((a, b) => (underMode ? b.rec - a.rec : 0) || b.amount - a.amount);
  useEffect(() => { if (underMode && !custom) setCols((c) => ({ ...c, expected: true, paid: true, variance: true, recover: true, by: true })); }, [underMode]);
  const vcols = CL_COLS.filter(([k]) => cols[k]);
  const eligible = (x) => x.d.status === "underpaid" && !x.d.appeal && x.d.daysLeft >= 0;
  const nSel = items.filter((x) => sel.includes(x.d.id)).length;
  const allOn = items.length > 0 && nSel === items.length;
  const toggleAll = () => setSel(allOn ? sel.filter((id) => !items.some((x) => x.d.id === id)) : [...new Set([...sel, ...items.map((x) => x.d.id)])]);
  const toggle = (id) => setSel(sel.includes(id) ? sel.filter((x) => x !== id) : [...sel, id]);
  const chosen = all.filter((x) => sel.includes(x.d.id));
  const appealable = chosen.filter(eligible);
  const high = items.filter((x) => eligible(x) && x.d.level === "High");
  const noContract = all.filter((x) => x.d.status === "no_contract");
  const baseCols = custom ? custom.cols : CL_DEFAULT;
  const colKey = vcols.map(([k]) => k).join();
  const changed = grouping !== (custom ? custom.grouping : "status") || colKey !== CL_COLS.filter(([k]) => baseCols.includes(k)).map(([k]) => k).join();
  const sortChanged = !!custom && (sort.k !== custom.sort.k || sort.dir !== custom.sort.dir);
  const activeF = filters.filter((f) => f.vals.length > 0);
  const modified = activeF.length > 0 || changed || sortChanged;
  const resetAll = () => { const c = cfgOf(kind); setFilters([]); setGrouping(c.grouping); setCols(colsToMap(c.cols)); setSort(c.sort); setCollapsed({}); setOpenChip(null); };
  const sortBy = (k) => { if (!CL_SORT[k]) return; setSort(sort.k === k ? { k, dir: -sort.dir } : { k, dir: -1 }); };
  const exportCsv = () => { downloadCsv("claims.csv", vcols.map(([, l]) => l), sorted.map((x) => vcols.map(([k]) => (k === "id" ? x.d.id : k === "status" ? x.st.label : k === "tis" ? x.tis + "d" : k === "stage" ? x.stage.label : k === "patient" ? x.d.name : k === "provider" ? x.d.provider : k === "dos" ? mdy(x.d.dos) : k === "ins" ? x.ins : k === "expected" ? fmt(x.d.expected) : k === "paid" ? fmt(x.d.paid) : k === "variance" ? fmt(x.d.variance) : k === "recover" ? x.d.level || "" : k === "by" ? (x.d.status === "underpaid" ? x.d.daysLeft + " days" : "") : x.d.assignee || "")))); toast(`Exported ${sorted.length} claims to claims.csv`); };
  const startSave = () => {
    if (custom) { onUpdateView(custom.id, { filters: allFilters, grouping, cols: CL_COLS.map(([k]) => k).filter((k) => cols[k]), sort }); setFilters([]); return; }
    setSaveName(""); setNaming(true); setOpenChip(null);
  };
  const doSave = () => {
    if (!saveName.trim()) return;
    onSaveView({ name: saveName.trim(), filters, grouping, cols: CL_COLS.map(([k]) => k).filter((k) => cols[k]), sort: underMode ? { k: "recover", dir: -1 } : sort });
    setNaming(false);
  };
  const cell = (k, x) => {
    const d = x.d;
    switch (k) {
      case "id": return <span className="clid">{d.id}</span>;
      case "status": return <StatusPill st={x.st} />;
      case "tis": return x.tis + "d";
      case "stage": return <span className="pill"><Ring n={x.stage.n} />{x.stage.label}</span>;
      case "patient": return <button className="plink" onClick={(e) => { e.stopPropagation(); setOpenClaim(d.id); }}>{d.name}</button>;
      case "provider": return d.provider;
      case "dos": return mdy(d.dos);
      case "ins": return <span className="pill">{d.status === "no_contract" ? <AlertTriangle size={14} className="warnc" aria-label="No contract on file" /> : <span className="insdot" />}{x.ins}</span>;
      case "expected": return d.expected == null ? <span className="muted">n/a</span> : fmt(d.expected);
      case "paid": return fmt(d.paid);
      case "variance": return d.variance ? <span className="neg b">-{fmt(d.variance)}</span> : fmt(0);
      case "recover": return d.status === "underpaid" ? <span><Chip tone={levelTone[d.level]}>{d.level}</Chip><span className="sub">{d.level === "Closed" ? "Window closed" : "Expect " + fmt(d.recover)}</span></span> : "";
      case "by": return d.status === "underpaid" ? <span className={d.daysLeft < 0 ? "neg" : d.daysLeft <= 30 ? "warn" : ""}>{d.daysLeft < 0 ? "Closed" : d.daysLeft + " days"}</span> : "";
      default: return (
        <span onClick={(e) => e.stopPropagation()}>
          {d.assignee ? <button className="asg on" aria-label={"Assigned to " + d.assignee + ", select to unassign"} onClick={() => onAssign([d.id], null)}>{d.assignee}</button> : <button className="asg" aria-label={"Assign " + d.id + " to me"} onClick={() => onAssign([d.id], "LR")}><UserPlus size={16} /></button>}
        </span>
      );
    }
  };
  const tabs = [["all", "All Claims"], ["workable", "Workable Claims"], ["mine", "My Claims"]];

  return (
    <div className="clpage">
      <div className="cl-top">
        <div className="cl-tabs" role="tablist">
          {tabs.map(([k, l]) => <button key={k} role="tab" aria-selected={kind === k} className={"cl-tab" + (kind === k ? " on" : "")} onClick={() => setView(k)}>{l}{kind === k ? ` (${items.length.toLocaleString()})` : ""}</button>)}
          {customViews.length > 0 && <span className="cl-div" />}
          {customViews.map((v) => (
            <span key={v.id} className={"cl-tab cv" + (kind === v.id ? " on" : "")}>
              <button role="tab" aria-selected={kind === v.id} className="cv-b" onClick={() => setView(v.id)}>{v.name}{kind === v.id ? ` (${items.length.toLocaleString()})` : ""}</button>
              {kind === v.id && <button className="cv-x" aria-label={"Delete view " + v.name} onClick={() => onDeleteView(v.id)}><X size={13} /></button>}
            </span>
          ))}
        </div>
        <div className="cl-act">
          <button className="tgl" aria-label="History" disabled title="History"><History size={18} /></button>
          <button className="tgl" aria-label="Export claims" onClick={exportCsv}><Download size={18} /></button>
          <button className="tgl" aria-label="Analytics" onClick={onAnalytics}><BarChart3 size={18} /></button>
          <button className="tgl" aria-label="Help" onClick={() => toast("Not part of this demo")}><CircleHelp size={18} /></button>
          <button className="btn primary" onClick={() => toast("Not part of this demo")}><Plus size={16} />Create Claim</button>
        </div>
      </div>
      {naming && (
        <div className="cl-name">
          <input className="cl-nameinput" autoFocus aria-label="View name" placeholder="Name your view..." value={saveName} onChange={(e) => setSaveName(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") doSave(); if (e.key === "Escape") setNaming(false); }} />
          <div className="row gap"><button className="pillbtn accent" onClick={() => setNaming(false)}>Cancel</button><button className="pillbtn primary" disabled={!saveName.trim()} onClick={doSave}>Save View</button></div>
        </div>
      )}
      <div className="cl-filter">
        <div className="popwrap" ref={fRef}>
          <button className="pillbtn" aria-haspopup="menu" aria-expanded={fOpen} onClick={() => setFOpen(!fOpen)}><ListFilter size={16} />Filter</button>
          {fOpen && (
            <div className="menu fmenu" role="menu">
              {fopts.filter(([k]) => !filters.some((f) => f.k === k)).map(([k]) => <button key={k} role="menuitem" className="menu-i" onClick={() => addField(k)}>{FLABEL[k]}</button>)}
              {fopts.every(([k]) => filters.some((f) => f.k === k)) && <div className="menu-h">All fields are in use</div>}
            </div>
          )}
        </div>
        <div className="row gap wrap" ref={cRef}>
          {filters.map((f) => {
            const vals = (fopts.find((o) => o[0] === f.k) || [0, []])[1];
            const isOp = openChip && openChip.k === f.k && openChip.kind === "op", isVal = openChip && openChip.k === f.k && openChip.kind === "val";
            return (
              <span key={f.k} className="fchip2">
                <span className="fc-f"><ListChecks size={14} />{FLABEL[f.k]}</span>
                <span className="popwrap">
                  <button className="fc-op" aria-haspopup="menu" aria-expanded={isOp} onClick={() => setOpenChip(isOp ? null : { k: f.k, kind: "op" })}>{f.op === "out" ? "excludes" : "includes any of"}<ChevronDown size={14} /></button>
                  {isOp && <div className="menu fopm" role="menu">{[["in", "includes any of"], ["out", "excludes"]].map(([v, l]) => <button key={v} role="menuitem" className="menu-i" onClick={() => { setChip(f.k, { op: v }); setOpenChip(null); }}>{l}</button>)}</div>}
                </span>
                <span className="popwrap">
                  <button className="fc-v" aria-haspopup="listbox" aria-expanded={isVal} title={f.vals.join(", ")} onClick={() => setOpenChip(isVal ? null : { k: f.k, kind: "val" })}>{f.vals.length} selected<ChevronDown size={14} /></button>
                  {isVal && <div className="menu fvmenu" role="listbox" aria-label={FLABEL[f.k] + " values"}>{vals.map((v) => <label key={v} className="menu-i chk"><input type="checkbox" checked={f.vals.includes(v)} onChange={(e) => setChip(f.k, { vals: e.target.checked ? [...f.vals, v] : f.vals.filter((y) => y !== v) })} />{v}</label>)}</div>}
                </span>
                <button className="fc-x" aria-label={"Remove filter " + FLABEL[f.k]} onClick={() => { setFilters(filters.filter((y) => y !== f)); setOpenChip(null); }}><X size={14} /></button>
              </span>
            );
          })}
        </div>
        <span className="grow" />
        {underMode && (
          <>
            <button className="pillbtn" disabled={!high.length} onClick={() => setSel([...new Set([...sel, ...high.map((x) => x.d.id)])])}>Select high recoverability ({high.length})</button>
          </>
        )}
        {modified && !naming && <><button className="rstbtn" onClick={resetAll}>Reset</button><button className="pillbtn accent" onClick={startSave}>Save</button><span className="vsep" /></>}
        <div className="popwrap" ref={dRef}>
          <button className="pillbtn" aria-haspopup="dialog" aria-expanded={dOpen} onClick={() => setDOpen(!dOpen)}><SlidersHorizontal size={16} />Display{(changed || (activeF.length > 0 && !custom)) && !naming && <span className="reddot" aria-label="Display changed" />}</button>
          {dOpen && (
            <div className="pop dsp" role="dialog" aria-label="Display options">
              <div className="cfg-s"><div className="dprow"><span>Grouping</span><select className="fsel" aria-label="Grouping" value={grouping} onChange={(e) => { setGrouping(e.target.value); setCollapsed({}); }}><option value="status">Status and payer</option><option value="payer">Payer</option><option value="none">None</option></select></div></div>
              <div className="cfg-b"><div className="k">Columns</div>{CL_COLS.map(([k, l]) => <label key={k} className="crowc"><input type="checkbox" checked={!!cols[k]} disabled={cols[k] && vcols.length === 1} onChange={(e) => setCols({ ...cols, [k]: e.target.checked })} />{l}</label>)}</div>
              <div className="pfoot"><button className="link" onClick={() => { const c = cfgOf(kind); setGrouping(c.grouping); setCols(colsToMap(c.cols)); }}>Reset</button></div>
            </div>
          )}
        </div>
      </div>
      {underMode && !loaded && noContract.length > 0 && (
        <div className="banner amber clb"><AlertTriangle size={16} /><span><b>{noContract.length} claims</b> have no contract on file, so their underpayments cannot be detected.</span><button className="btn" onClick={goLoad}>Load the contract</button></div>
      )}
      <div className="clwrap">
        <table className="cltbl">
          <thead><tr>
            <th className="sel"><input type="checkbox" aria-label="Select all claims" ref={(el) => { if (el) el.indeterminate = nSel > 0 && !allOn; }} checked={allOn} disabled={!items.length} onChange={toggleAll} /></th>
            {vcols.map(([k, l, w]) => (
              <th key={k} className={(k === "asg" ? "asg-h " : "") + (CL_SORT[k] ? "sortable" : "")} style={{ minWidth: w }} onClick={() => sortBy(k)} aria-sort={sort.k === k ? (sort.dir < 0 ? "descending" : "ascending") : undefined}>
                {l}{sort.k === k && <span className="sarrow">{sort.dir < 0 ? "\u2193" : "\u2191"}</span>}
              </th>
            ))}
          </tr></thead>
          <tbody>
            {groups.map((g) => {
              const open = g.head === null || collapsed[g.key] === false || (collapsed[g.key] === undefined && (underMode || g === groups[0]));
              const h = g.head;
              return (
                <React.Fragment key={g.key}>
                  {h && (
                    <tr className="clgrp"><td colSpan={vcols.length + 1}>
                      <div className="clgin">
                        <button className="gcol" aria-label={open ? "Collapse group" : "Expand group"} aria-expanded={open} onClick={() => setCollapsed({ ...collapsed, [g.key]: !open ? false : true })}>{open ? <ChevronUp size={18} /> : <ChevronDown size={18} />}</button>
                        {grouping === "payer" ? <span className="gchip">{h.d.master}</span> : <><StatusPill st={h.st} /><span className="gchip">{h.ins}</span><span className="gchip">{h.next}</span><span className="gchip">{h.method}</span></>}
                        <span className="gchip amt"><b>{fmt(g.amount)}</b><span className="gsep">|</span>{g.items.length}</span>
                      </div>
                    </td></tr>
                  )}
                  {open && g.items.slice(0, limits[g.key] || 150).map((x) => (
                    <tr key={x.d.id} className={"clrow" + (sel.includes(x.d.id) ? " picked" : "")} onClick={() => setOpenClaim(x.d.id)}>
                      <td className="sel" onClick={(e) => e.stopPropagation()}><input type="checkbox" aria-label={"Select " + x.d.id} checked={sel.includes(x.d.id)} onChange={() => toggle(x.d.id)} /></td>
                      {vcols.map(([k]) => <td key={k} className={k === "asg" ? "asg-c" : ""}>{cell(k, x)}</td>)}
                    </tr>
                  ))}
                  {open && g.items.length > (limits[g.key] || 150) && <tr className="clmore"><td colSpan={vcols.length + 1}><button className="link" onClick={() => setLimits({ ...limits, [g.key]: (limits[g.key] || 150) + 300 })}>Show {Math.min(300, g.items.length - (limits[g.key] || 150))} more of {g.items.length - (limits[g.key] || 150)} remaining</button></td></tr>}
                </React.Fragment>
              );
            })}
            {!items.length && <tr><td colSpan={vcols.length + 1} className="empty">{kind === "mine" ? "No claims are assigned to you." : "No claims match."}</td></tr>}
          </tbody>
        </table>
      </div>
      {sel.length > 0 && (
        <div className="bulkbar" role="region" aria-label="Bulk actions">
          <span className="bb-n">{sel.length} selected</span>
          <button className="bb-btn primary" disabled={!appealable.length} title={appealable.length ? "" : "None of the selected claims can be appealed"} onClick={() => startAppeal(appealable.map((x) => x.d.id))}><Send size={14} />Appeal {appealable.length} {appealable.length === 1 ? "claim" : "claims"}</button>
          <button className="bb-btn" onClick={() => onAssign(sel, "LR")}>Assign to me</button>
          <button className="bb-btn" onClick={() => setSel([])}>Clear</button>
        </div>
      )}
    </div>
  );
}

function ClaimFlyout({ d, onClose, startAppeal, openDoc }) {
  const term = d.contract ? (d.pattern === "escalator" ? d.contract.terms.find((t) => t.ruleKey === "escalator") : d.pattern === "pta" ? d.contract.terms.find((t) => t.ruleKey === "pta") : d.contract.terms.find((t) => t.category === "Appeals")) : null;
  return (
    <div className="drawer wide" role="dialog" aria-label="Claim detail">
      <div className="drawer-head"><div><div className="crumb">Claim</div><div className="h2">{d.id}</div><div className="muted">Patient {d.pid} ({d.patient}). {d.apptType}, {d.facility} {d.state}. Service date {fmtDate(d.dos)}.</div></div><button className="icon" onClick={onClose} aria-label="Close"><X size={18} /></button></div>
      <div className="drawer-body">
        <div className="row gap wrap">{statusChip(d)}<span className="muted">{d.master}, {d.plan}</span>{d.status === "underpaid" && <Chip tone={levelTone[d.level]}>{d.level} recoverability</Chip>}</div>
        <div className="facts">
          <div><div className="k">Billed</div><div className="v">{fmt(d.billed)}</div></div>
          <div><div className="k">Expected allowed</div><div className="v">{d.expected == null ? "n/a" : fmt(d.expected)}</div></div>
          <div><div className="k">Paid on 835</div><div className="v">{fmt(d.paid)}</div></div>
          <div><div className="k">Variance</div><div className={"v" + (d.variance ? " neg" : "")}>{d.variance ? "-" + fmt(d.variance) : fmt(0)}</div></div>
        </div>
        <table className="tbl compact"><thead><tr><th>CPT</th><th>Service</th><th className="r">Units</th><th className="r" title="Expected allowed spread across the lines for CPT-level reporting. Underpayments are flagged on the visit total.">Expected (allocated) <AllocInfo /></th><th className="r" title="As the payer reported it on the 835">Paid</th>{d.pr ? <th className="r">Patient resp.</th> : null}</tr></thead>
          <tbody>{d.lines.map((l, i) => { const e = d.lineExp[i]; return (
            <tr key={i}><td className="b">{l.cpt}{l.cq ? <Chip tone="grey">CQ</Chip> : null}</td><td>{CPT[l.cpt]}</td><td className="r">{l.units}</td><td className="r">{e == null ? "n/a" : fmt(e)}</td><td className="r">{fmt(l.paid)}</td>{d.pr ? <td className="r">{fmt(l.pr || 0)}</td> : null}</tr>); })}</tbody></table>
        <div className="muted small cl-alloc">Underpayments are checked on the visit total ({fmt(d.expected || 0)} expected vs {fmt(d.paid)} paid{d.pr ? ` + ${fmt(d.pr)} patient responsibility (${d.prReason || "PR"})` : ""}). Line amounts are allocated for reporting; payers may allocate or bundle differently.</div>
        {d.trace && (
          <div className="trc"><div className="b">How expected allowed was calculated</div><div className="muted small">Set when the claim was created, from its procedures and the contract. The remittance is compared with it when it posts.</div>
            <div className="trc-r"><span className="muted">Starting amount</span><span className="mono">{fmt(d.trace.start)}</span></div>
            {d.trace.steps.map((s2, i) => <div key={i} className={"trc-r" + (s2.met ? "" : " off")}><span><span className="ch-pri">{s2.r.priority}</span> {s2.r.title}<span className="muted small"> · {s2.met ? s2.how : s2.why}</span></span><span className="mono">{s2.met ? fmt(s2.after) : ""}</span></div>)}
            <div className="trc-r trc-t"><span>Expected allowed</span><span className="mono">{fmt(d.trace.final)}</span></div>
          </div>
        )}
        {d.status === "underpaid" && (
          <div className="why"><div className="b">Why this was flagged</div><div>{d.reason}</div><div className="muted">835 adjustment {PATTERN[d.pattern] ? PATTERN[d.pattern].carc : "CO-45"} on remittance {d.remitId}, posted {fmtDate(d.remitDate)}.</div></div>
        )}
        {d.contract && (
          <div className="ccard">
            <div className="row between"><div className="b">Contract on file</div>{d.contract.id === "cascadia" && <button className="link" onClick={() => openDoc(d.contract.id, term ? term.source : null)}>View contract</button>}</div>
            <div>{d.contract.masterPayer}, {d.plan}</div><div className="muted">Effective {fmtDate(d.contract.effectiveStart)} to {fmtDate(d.contract.effectiveEnd)}</div>
            {term && <div className="quote"><span className="b">Section {term.section}.</span> {term.summary}</div>}
          </div>
        )}
        {d.status === "underpaid" && <div className="muted">Appeal window closes {fmtDate(d.deadline)} ({d.daysLeft < 0 ? "closed" : d.daysLeft + " days left"}).</div>}
        <div className="row gap">
          {d.status === "underpaid" && !d.appeal && d.daysLeft >= 0 && <button className="btn primary" onClick={() => startAppeal([d.id])}><Send size={14} />Appeal underpayment</button>}
          {d.appeal && <Chip tone="navy">Appeal {d.appeal.id}, {d.appeal.status.toLowerCase()}</Chip>}
        </div>
      </div>
    </div>
  );
}

/* ---------- appeal letters ---------- */
function letterTemplate(d) {
  const lines = d.lines.map((l, i) => { const e = d.lineExp[i]; return `  CPT ${l.cpt}, ${l.units} unit${l.units > 1 ? "s" : ""}: contracted ${fmt(e)}, paid ${fmt(l.paid)}`; }).join("\n");
  const basis = d.pattern === "escalator" ? `Section ${(d.contract.terms.find((t) => t.ruleKey === "escalator") || {}).section || "4.3"} of our agreement increases contracted rates by ${d.contract.escalatorPct}% effective ${fmtDate(d.contract.escalatorStart)}. The remittance reflects the prior year rate.`
    : d.pattern === "pta" ? "Our agreement pays services delivered by a physical therapist assistant at 100% of the contracted rate. The remittance reduced CQ lines to 85%."
    : "We request a policy review of the edit applied to CPT 97530, which our fee schedule lists as separately payable.";
  return `Re: Underpayment dispute, claim ${d.id}\nPatient ID ${d.pid}, service date ${fmtDate(d.dos)}, remittance ${d.remitId} dated ${fmtDate(d.remitDate)}\n\nTo the Provider Disputes Department, ${d.master}:\n\n${basis}\n\nThe claim was paid ${fmt(d.paid)} against a contracted amount of ${fmt(d.expected)}, a shortfall of ${fmt(d.variance)}.\n\nLine detail:\n${lines}\n\nPlease reprocess the claim at the contracted rate and remit the difference. Supporting documents are attached.\n\nRidgeline Physical Therapy Group, Revenue Cycle`;
}

const AP_STEPS = ["Setup", "Cover Letter", "Payer Form", "Review and submit"];
const mdy = (s) => (s ? s.slice(5, 7) + "/" + s.slice(8, 10) + "/" + s.slice(0, 4) : "");
const kindOf = (n) => (/\.pdf$/i.test(n) ? ["PDF", "rust"] : /\.xlsx?$/i.test(n) ? ["XLS", "moss"] : /\.docx?$/i.test(n) ? ["DOC", "navy"] : ["IMG", "navy"]);
const sizeOf = (s) => 48 + (String(s).split("").reduce((a, c) => a + c.charCodeAt(0), 0) % 140);

function groupTemplate(g) {
  if (g.claims.length === 1) return letterTemplate(g.claims[0]);
  const c0 = g.claims[0];
  const basis = g.pattern === "escalator" ? `Our agreement increases contracted rates ${c0.contract.escalatorPct}% effective ${fmtDate(c0.contract.escalatorStart)}. The attached remittances reflect the prior year rate.`
    : g.pattern === "pta" ? "Our agreement pays services by a physical therapist assistant at 100% of the contracted rate. The attached remittances reduced CQ lines to 85%."
    : "We request a policy review of the edits listed in the attached worksheet.";
  return `Re: Underpayment dispute, ${g.claims.length} claims\n\nTo the Provider Disputes Department, ${g.master}:\n\n${basis}\n\nAn itemized worksheet lists each claim, remittance, contracted amount, paid amount, and shortfall. Total shortfall: ${fmt(r2(g.claims.reduce((s, c) => s + c.variance, 0)))}.\n\nPlease reprocess these claims at the contracted rate and remit the difference within 30 days. Supporting documents are attached.\n\nRidgeline Physical Therapy Group, Revenue Cycle`;
}

function AiBanner({ title, children }) {
  const [v, setV] = useState(null);
  return (
    <div className="aibanner">
      <Sparkles size={16} />
      <div className="grow"><div className="b">{title}</div>{children && <div className="muted small">{children}</div>}</div>
      <button className={"icon" + (v === "up" ? " sel" : "")} aria-label="Helpful" onClick={() => setV("up")}><ThumbsUp size={16} /></button>
      <button className={"icon" + (v === "down" ? " sel" : "")} aria-label="Not helpful" onClick={() => setV("down")}><ThumbsDown size={16} /></button>
    </div>
  );
}
function ACard({ title, right, children, startOpen = true }) {
  const [open, setOpen] = useState(startOpen);
  return (
    <section className="acard">
      <div className="acard-h">
        <button className="acard-t" aria-expanded={open} onClick={() => setOpen(!open)}>{title}<ChevronDown size={16} className={open ? "" : "flipc"} /></button>
        {right}
      </div>
      {open && <div className="acard-b">{children}</div>}
    </section>
  );
}
function Fld({ label, value, onChange, readOnly, wide, area }) {
  return (
    <label className={"fld" + (wide ? " wide" : "") + (readOnly ? " ro" : "")}>
      <span>{label}</span>
      {area ? <textarea value={value} readOnly={readOnly} onChange={(e) => onChange && onChange(e.target.value)} rows={3} /> : <input value={value} readOnly={readOnly} onChange={(e) => onChange && onChange(e.target.value)} />}
    </label>
  );
}

function AppealPackageFlow({ ids, claims, onCancel, onSubmit, setAiHook, onViewAppeals }) {
  const all = ids.map((id) => claims.find((c) => c.id === id)).filter(Boolean);
  const bulk = all.length > 1;
  const [step, setStep] = useState(1);
  const [done, setDone] = useState(null);
  const [menu, setMenu] = useState(false);
  const [skipped, setSkipped] = useState({});
  const [visited, setVisited] = useState({ 1: true });
  const [type, setType] = useState("full");
  const [off, setOff] = useState({});
  const [openRow, setOpenRow] = useState({});
  const [docOff, setDocOff] = useState({});
  const [extra, setExtra] = useState([]);
  const [docTab, setDocTab] = useState("All");
  const [gk, setGk] = useState(null);
  const [letters, setLetters] = useState({});
  const [forms, setForms] = useState({});
  const [zoom, setZoom] = useState(100);
  const [pv, setPv] = useState("Package");
  const [formType, setFormType] = useState("Provider payment dispute form");
  const menuRef = useRef(null);
  const fileRef = useRef(null);

  const items = all.filter((c) => !off[c.id]);
  const groups = useMemo(() => {
    const g = {};
    items.forEach((c) => { const k = c.master + "|" + c.pattern; (g[k] = g[k] || { key: k, master: c.master, pattern: c.pattern, claims: [] }).claims.push(c); });
    return Object.values(g);
  }, [items.map((c) => c.id).join()]);
  const active = groups.find((g) => g.key === gk) || groups[0];
  const sig = active ? active.claims.map((c) => c.id).join() : "";
  const disputed = r2(items.reduce((s, c) => s + c.variance, 0));
  const recover = r2(items.reduce((s, c) => s + c.recover, 0));
  const soonest = items.length ? [...items].sort((a, b) => a.daysLeft - b.daysLeft)[0] : null;

  const docs = useMemo(() => {
    const d = []; const seen = {};
    items.forEach((c) => {
      if (c.contract && !seen[c.contract.id]) { seen[c.contract.id] = 1; d.push({ id: "ct-" + c.contract.id, name: c.contract.file.replace(/\.pdf$/i, "") + "_excerpt.pdf", cat: "Contract", up: "11/16/2026", by: "Air", size: sizeOf(c.contract.id) + " KB", cid: c.contract.id }); }
    });
    items.forEach((c) => d.push({ id: "rm-" + c.id, name: c.remitId + "_" + c.id + ".pdf", cat: "Remittance", up: mdy(c.remitDate), by: "Remittance bot", size: sizeOf(c.id) + " KB", claim: c.id }));
    groups.forEach((g) => d.push({ id: "ws-" + g.key, name: "Variance_worksheet_" + g.master.split(" ")[0] + (g.pattern ? "_" + g.pattern : "") + ".xlsx", cat: "Worksheet", up: "11/16/2026", by: "Air", size: "18 KB" }));
    return [...d, ...extra];
  }, [items.map((c) => c.id).join(), extra.length]);
  const incl = (d) => !docOff[d.id];
  const chosen = docs.filter(incl);
  const checklist = [
    ["Claims selected", items.length > 0],
    ["Contract excerpt attached", items.length > 0 && items.every((c) => !c.contract || chosen.some((d) => d.cid === c.contract.id))],
    ["Remittance attached for every claim", items.length > 0 && items.every((c) => chosen.some((d) => d.claim === c.id))],
    ["Appeal window open", items.length > 0 && items.every((c) => c.daysLeft >= 0)],
  ];
  const doneCount = checklist.filter((x) => x[1]).length;

  const form = active ? (forms[active.key] && forms[active.key].sig === sig ? forms[active.key].v : null) : null;
  const termFor = (g) => { const c = g.claims[0]; return c.contract.terms.find((t) => t.ruleKey === (g.pattern === "escalator" ? "escalator" : g.pattern === "pta" ? "pta" : "__")) || c.contract.terms.find((t) => t.category === "Appeals"); };
  const defaults = (g) => {
    const cl = g.claims; const dos = cl.map((c) => c.dos).sort(); const rm = cl.map((c) => c.remitDate).sort(); const term = termFor(g);
    return {
      date: "11/16/2026", level: "First-level appeal", payer: g.master, plan: [...new Set(cl.map((c) => c.plan))].join(", "),
      provider: "Ridgeline Physical Therapy Group", tin: "12-3456789 / 1234567890", contact: "Appeals Team", phone: "(860) 555-0187", address: "100 Main Street, Suite 200, Hartford, CT 06103",
      claimIds: cl.length > 3 ? cl.slice(0, 3).map((c) => c.id).join(", ") + ` and ${cl.length - 3} more` : cl.map((c) => c.id).join(", "),
      claims: String(cl.length), service: mdy(dos[0]) + (dos.length > 1 ? " to " + mdy(dos[dos.length - 1]) : ""), remit: mdy(rm[0]) + (rm.length > 1 ? " to " + mdy(rm[rm.length - 1]) : ""),
      cpt: [...new Set(cl.flatMap((c) => c.lines.map((l) => l.cpt)))].join(", "), disputed: fmt(r2(cl.reduce((s, c) => s + c.variance, 0))),
      contractRef: (cl[0].contract.file) + (term ? ", Section " + term.section : ""), deadline: mdy(cl.map((c) => c.deadline).sort()[0]),
      why: PATTERN[g.pattern] ? PATTERN[g.pattern].short : "Underpaid", explain: cl[0].reason,
    };
  };
  const f = form || (active ? defaults(active) : {});
  const setF = (k, v) => active && setForms((p) => ({ ...p, [active.key]: { sig, v: { ...f, [k]: v } } }));

  const L = active ? letters[active.key] : null;
  const letterOk = L && L.sig === sig;
  async function draft(g, s) {
    setLetters((p) => ({ ...p, [g.key]: { sig: s, text: "", busy: true, live: null } }));
    const base = groupTemplate(g);
    let text = base, live = false;
    try {
      const out = await callAI("You write concise, professional payer appeal letters for physical therapy underpayments. Plain text, under 190 words, no markdown, no bullet symbols. Keep the Re: line and the sign-off. Do not invent facts.", "Rewrite this appeal letter so it is polished and firm while keeping every number and fact exactly as given:\n\n" + base);
      if (out && out.length > 150) { text = out.trim(); live = true; }
    } catch (e) { /* keep template */ }
    setLetters((p) => (p[g.key] && p[g.key].sig === s ? { ...p, [g.key]: { sig: s, text, busy: false, live } } : p));
  }
  useEffect(() => { if (step === 2 && active && !letterOk) draft(active, sig); }, [step, sig, active && active.key]);

  useEffect(() => {
    if (!menu) return;
    const h = (e) => { if (menuRef.current && !menuRef.current.contains(e.target)) setMenu(false); };
    const k = (e) => { if (e.key === "Escape") setMenu(false); };
    document.addEventListener("mousedown", h); document.addEventListener("keydown", k);
    return () => { document.removeEventListener("mousedown", h); document.removeEventListener("keydown", k); };
  }, [menu]);

  useEffect(() => {
    setAiHook({
      context: `The user is building an appeal package for ${items.length} underpaid claim${items.length > 1 ? "s" : ""} (step ${step} of 4: ${AP_STEPS[step - 1]}). Total disputed ${fmt(disputed)}, expected recovery ${fmt(recover)}. Earliest deadline ${soonest ? mdy(soonest.deadline) + " (" + soonest.daysLeft + " days left)" : "n/a"}. Groups: ${groups.map((g) => `${g.master}, ${PATTERN[g.pattern] ? PATTERN[g.pattern].short : "Underpaid"}, ${g.claims.length} claims, ${fmt(r2(g.claims.reduce((s, c) => s + c.variance, 0)))}`).join(" | ")}. Reasons: ${[...new Set(items.map((c) => c.reason))].join(" ")} Documents included: ${chosen.map((d) => d.name).join(", ")}. Checklist: ${checklist.map((x) => x[0] + (x[1] ? " done" : " open")).join("; ")}. The packet has a cover letter, a payer dispute form, the contract excerpt, the 835 remittances and an itemized worksheet. After submission the payer has 30 days to respond.`,
      prompts: [{ q: "Which documents should I send?" }, { q: "Why this submission?" }, { q: "What happens after I submit?" }],
    });
  }, [items.length, step, chosen.length, disputed]);

  const next = () => { const n = Math.min(4, step + 1); setStep(n); setVisited({ ...visited, [n]: true }); };
  const status = (i) => (skipped[i] ? "Skipped" : i < step ? "Complete" : i === step ? "In progress" : visited[i] ? "In progress" : "Pending");
  const canNext = step === 1 ? items.length > 0 && doneCount >= 1 : step === 2 ? letterOk && !L.busy : true;
  const submit = () => {
    const batch = "APL-" + (4100 + Math.floor(Math.random() * 800));
    onSubmit(items.map((c) => c.id), batch, bulk);
    setDone({ batch, n: items.length, amt: disputed });
  };
  const addFiles = (list) => {
    const arr = [...list].map((f, i) => ({ id: "x-" + Date.now() + "-" + i, name: f.name, cat: "Other", up: "11/16/2026", by: "You", size: Math.max(1, Math.round(f.size / 1024)) + " KB" }));
    if (arr.length) setExtra((p) => [...p, ...arr]);
  };

  const topCrumb = bulk ? "Claims" : all[0] ? all[0].id : "Claims";
  const cats = ["All", "Contract", "Remittance", "Worksheet", "Other"];
  const shownDocs = docs.filter((d) => docTab === "All" || d.cat === docTab);
  const allShownOn = shownDocs.length > 0 && shownDocs.every(incl);
  const packetList = (
    <aside className="clist apclist" aria-label={bulk ? "Packets" : "Patient"}>
      <div className="clist-h">{bulk ? "Packets" : "Patient"} <span className="cnt">{groups.length}</span></div>
      {groups.map((g) => {
        const on = !!active && g.key === active.key, lt = letters[g.key];
        const reason = PATTERN[g.pattern] ? PATTERN[g.pattern].short : "Underpaid";
        const title = bulk ? g.master : g.claims[0].name;
        const sub = bulk ? g.claims.length + (g.claims.length === 1 ? " claim" : " claims") + " | " + reason : g.claims[0].id + " | " + g.master;
        return (
          <div key={g.key} className={"citem" + (on ? " on" : "")}>
            <button className="citem-b" title={title + ", " + sub} aria-current={on ? "true" : undefined} onClick={() => setGk(g.key)}>
              {lt ? <CheckCircle2 size={20} className="okc" /> : <Circle size={20} />}
              <span className="ct"><span className="c1 ellip">{title}</span><span className="c2">{sub}</span></span>
            </button>
          </div>
        );
      })}
    </aside>
  );

  if (done) return (
    <div className="flowwrap">
      <div className="fhead"><div className="fbc"><span className="bc-link">{topCrumb}</span><span className="bc-sep">/</span><span className="bc-cur">Create Appeal Package</span></div></div>
      <div className="emptyfull">
        <div className="emptyicon ok"><CheckCircle2 size={30} /></div>
        <div className="h2">{done.n > 1 ? `${done.n} appeals submitted` : "Appeal submitted"}</div>
        <p className="muted emptycopy">Batch {done.batch}. {fmt(done.amt)} in dispute. The payer has 30 days to respond, and each claim keeps its own deadline and status.</p>
        <div className="row gap"><button className="btn" onClick={onCancel}>Back to claims</button><button className="btn primary" onClick={onViewAppeals}>View in Claims</button></div>
      </div>
    </div>
  );

  return (
    <div className="flowwrap">
      <div className="fhead">
        <div className="fbc"><span className="bc-link">{topCrumb}</span><span className="bc-sep">/</span><span className="bc-cur">Create Appeal Package</span></div>
        <div className="fhead-r">
          <div className="stepwrap" ref={menuRef}>
            <button className="stepbtn" aria-haspopup="menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>{step} of 4: {AP_STEPS[step - 1]}<ChevronDown size={14} /></button>
            {menu && (
              <div className="menu stepmenu" role="menu">
                {AP_STEPS.map((n, i) => (
                  <button key={n} role="menuitem" className={"step-i" + (step === i + 1 ? " on" : "")} disabled={i + 1 > step && !visited[i + 1]} onClick={() => { setStep(i + 1); setMenu(false); }}>
                    <span className="stepnum">{i + 1}</span><span><span className="b">{n}</span><span className="sub">{status(i + 1)}</span></span>
                  </button>
                ))}
              </div>
            )}
          </div>
          <span className="vdiv" />
          <button className="cancel" onClick={onCancel}>Cancel</button>
          {(step === 2 || step === 3) && <button className="btn outline" onClick={() => { setSkipped({ ...skipped, [step]: true }); next(); }}>Skip<SkipForward size={14} /></button>}
          {step < 4 ? <button className="btn primary" disabled={!canNext} onClick={next}>Continue<ArrowRight size={14} /></button>
            : <button className="btn primary" disabled={!items.length || doneCount < 4} onClick={submit}><Send size={14} />Submit {items.length > 1 ? items.length + " appeals" : "appeal"}</button>}
        </div>
      </div>

      {step <= 3 && (
        <div className="aprow">
          {packetList}
          <div className="apmain">
      {step === 1 && (
        <div className="flowbody"><div className="apcol">
          <AiBanner title="Pick the documents to send">
            Appealing <b>{items.length} of {all.length}</b> {all.length > 1 ? "claims" : "claim"} | Disputed <b>{fmt(disputed)}</b> | Documents <b>{chosen.length} selected</b> | Checklist <b>{doneCount} of 4</b> | Deadline <b>{soonest ? mdy(soonest.deadline) + " (" + soonest.daysLeft + " days)" : "n/a"}</b>
          </AiBanner>

          <ACard title="Type of appeal">
            <div className="radios">
              <label><input type="radio" name="aptype" checked={type === "full"} onChange={() => setType("full")} /><span>Full appeal packet <span className="muted">(Letter, form, documents)</span></span></label>
              <label><input type="radio" name="aptype" checked={type === "docs"} onChange={() => setType("docs")} /><span>Documents only <span className="muted">(No letter, no form)</span></span></label>
            </div>
          </ACard>

          {active && (
            <ACard title={bulk ? "Remittances you are appealing" : "Remittance you are appealing"}>
              <div className="kv2">
                {[["Status", "Underpaid"], ["Index", "Primary"], ["Payer", active.master], ["Plan", f.plan], ["Reason", f.why], ["Claims", f.claims], ["Remit date", f.remit], ["Service date", f.service], ["Disputed", f.disputed], ["Appeal deadline", `${f.deadline} (${Math.min(...active.claims.map((c) => c.daysLeft))} days left)`], ["Contract", f.contractRef], ["Method", "Payer portal (simulated)"]].map(([k, v]) => <React.Fragment key={k}><span className="k2">{k}</span><span className="v2">{v}</span></React.Fragment>)}
                <span className="k2 span">Reason detail</span><span className="v2 span">{active.claims[0].reason}</span>
              </div>
            </ACard>
          )}

          <ACard title={bulk ? "Claims on this appeal" : "Procedures on this claim"} startOpen={!bulk} right={<span className="pillnote">{bulk ? "One packet per payer and reason (recommended)" : "One packet for this claim"}</span>}>
            <div className="plist">
              {all.map((c) => (
                <div key={c.id}>
                  <div className="prow">
                    <button className="icon" aria-label={openRow[c.id] ? "Collapse" : "Expand"} onClick={() => setOpenRow({ ...openRow, [c.id]: !openRow[c.id] })}>{openRow[c.id] ? <ChevronDown size={16} /> : <ChevronRight size={16} />}</button>
                    <input type="checkbox" aria-label={"Include " + c.id} checked={!off[c.id]} onChange={(e) => setOff({ ...off, [c.id]: !e.target.checked })} />
                    <span className="pname">{c.id} <span className="muted">{c.plan}, {c.facility}</span></span>
                    <span className="grow" />
                    <Chip tone="grey">{PATTERN[c.pattern] ? PATTERN[c.pattern].short : "Underpaid"}</Chip>
                    {[...new Set(c.lines.map((l) => l.cpt))].slice(0, 3).map((x) => <span key={x} className="cpt">{x}</span>)}
                    <span className="cpt wide">{fmt(c.variance)} at stake</span>
                  </div>
                  {openRow[c.id] && (
                    <div className="pexp"><table className="tbl compact"><thead><tr><th>CPT</th><th className="r">Units</th><th className="r">Contracted</th><th className="r">Paid</th><th className="r">Shortfall</th></tr></thead>
                      <tbody>{c.lines.map((l, i) => { const e = c.lineExp[i]; const v = e == null ? 0 : r2(e - l.paid); return <tr key={i}><td className="b">{l.cpt}</td><td className="r">{l.units}</td><td className="r">{fmt(e || 0)}</td><td className="r">{fmt(l.paid)}</td><td className={"r" + (v > 0.005 ? " neg" : "")}>{v > 0.005 ? fmt(v) : fmt(0)}</td></tr>; })}</tbody></table></div>
                  )}
                </div>
              ))}
            </div>
          </ACard>

          <ACard title="Documentation">
            <div className="dz" onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); addFiles(e.dataTransfer.files); }}>
              <span className="dzi"><Upload size={16} /></span>drop files here or <button className="link" onClick={() => fileRef.current.click()}>Browse Files</button>
              <input ref={fileRef} type="file" multiple hidden onChange={(e) => { addFiles(e.target.files); e.target.value = ""; }} />
            </div>
            <div className="tabs doctabs">{cats.map((c) => <button key={c} className={docTab === c ? "on" : ""} onClick={() => setDocTab(c)}>{c}</button>)}</div>
            <div className="tblwrap"><table className="tbl">
              <thead><tr><th style={{ width: 36 }}><input type="checkbox" aria-label="Select all documents" checked={allShownOn} onChange={() => { const n = { ...docOff }; shownDocs.forEach((d) => { if (allShownOn) n[d.id] = true; else delete n[d.id]; }); setDocOff(n); }} /></th><th>File</th><th>Category</th><th className="r">Uploaded</th><th>Uploaded by</th><th className="r">Size</th></tr></thead>
              <tbody>{shownDocs.map((d) => { const [k, tone] = kindOf(d.name); return (
                <tr key={d.id}><td><input type="checkbox" aria-label={"Include " + d.name} checked={incl(d)} onChange={(e) => setDocOff({ ...docOff, [d.id]: !e.target.checked })} /></td>
                  <td><Chip tone={tone}>{k}</Chip> <span className="doclink">{d.name}</span></td><td>{d.cat}</td><td className="r">{d.up}</td><td>{d.by}</td><td className="r">{d.size}</td></tr>); })}
                {!shownDocs.length && <tr><td colSpan={6} className="empty">No documents in this category.</td></tr>}</tbody></table></div>
          </ACard>
        </div></div>
      )}

      {(step === 2 || step === 3) && active && (
        <div className="fsplit even">
          <div className="apleft">
            {step === 2 ? (
              <>
                <ACard title="Claim and appeal values">
                  <div className="fgrid">
                    <Fld label="Payer" value={f.payer} onChange={(v) => setF("payer", v)} />
                    <Fld label="Appeal level" value={f.level} onChange={(v) => setF("level", v)} />
                    <Fld label="Claims in this packet" value={f.claims} readOnly />
                    <Fld label="Amount disputed" value={f.disputed} readOnly />
                    <Fld label="Service date(s)" value={f.service} onChange={(v) => setF("service", v)} />
                    <Fld label="Remit date(s)" value={f.remit} onChange={(v) => setF("remit", v)} />
                    <Fld label="Contract reference" value={f.contractRef} onChange={(v) => setF("contractRef", v)} wide />
                    <Fld label="Date" value={f.date} onChange={(v) => setF("date", v)} />
                    <Fld label="Appeal deadline" value={f.deadline} readOnly />
                  </div>
                </ACard>
                <ACard title="Document text">
                  <AiBanner title="Athelas AI suggested a cover letter based on the contract and the remittance variance" />
                  <label className="fld wide area"><span>Edit document content here</span>
                    <textarea value={letterOk ? L.text : ""} disabled={!letterOk || L.busy} placeholder={letterOk && L.busy ? "Athelas AI is drafting the letter" : ""} onChange={(e) => setLetters((p) => ({ ...p, [active.key]: { ...p[active.key], text: e.target.value } }))} rows={14} /></label>
                  {letterOk && !L.busy && <div className="muted small">{L.live ? "Drafted by Athelas AI from the claim and contract data." : "Drafted from a template because the live draft was unavailable."}</div>}
                </ACard>
              </>
            ) : (
              <ACard title="Payer form fields" right={<select className="pillsel" aria-label="Change payer form" value={formType} onChange={(e) => setFormType(e.target.value)}><option>Provider payment dispute form</option><option>Reconsideration request form</option></select>}>
                <AiBanner title="Athelas AI mapped these values. Click any box to edit it." />
                <div className="fgrid">
                  <Fld label="Today's date" value={f.date} onChange={(v) => setF("date", v)} />
                  <Fld label="Payer" value={f.payer} onChange={(v) => setF("payer", v)} />
                  <Fld label="Plan" value={f.plan} onChange={(v) => setF("plan", v)} />
                  <Fld label="Provider name" value={f.provider} onChange={(v) => setF("provider", v)} />
                  <Fld label="TIN / NPI" value={f.tin} onChange={(v) => setF("tin", v)} />
                  <Fld label="Contact name and title" value={f.contact} onChange={(v) => setF("contact", v)} />
                  <Fld label="Contact phone" value={f.phone} onChange={(v) => setF("phone", v)} />
                  <Fld label="Contact address" value={f.address} onChange={(v) => setF("address", v)} wide />
                  <Fld label="Claim ID(s)" value={f.claimIds} onChange={(v) => setF("claimIds", v)} wide />
                  <Fld label="Service date(s)" value={f.service} onChange={(v) => setF("service", v)} />
                  <Fld label="Remittance date(s)" value={f.remit} onChange={(v) => setF("remit", v)} />
                  <Fld label="CPT codes disputed" value={f.cpt} onChange={(v) => setF("cpt", v)} />
                  <Fld label="Amount in dispute" value={f.disputed} onChange={(v) => setF("disputed", v)} />
                  <Fld label="Contract reference" value={f.contractRef} onChange={(v) => setF("contractRef", v)} wide />
                  <Fld label="Explanation of your request" value={f.explain} onChange={(v) => setF("explain", v)} wide area />
                </div>
              </ACard>
            )}
          </div>
          <div className="apright">
            <div className="pvhead">
              <div className="tabs">{["Package", "Claim Details", "Documentation"].map((t) => <button key={t} className={pv === t ? "on" : ""} onClick={() => setPv(t)}>{t}</button>)}</div>
            </div>
            {pv === "Package" && (
              <div className="pvbar">
                <button className="icon" aria-label="Zoom out" onClick={() => setZoom(Math.max(70, zoom - 10))}><ZoomOut size={16} /></button><span className="zoomv">{zoom}%</span><button className="icon" aria-label="Zoom in" onClick={() => setZoom(Math.min(160, zoom + 10))}><ZoomIn size={16} /></button>
                <span className="grow" /><span className="muted">1 of 1</span>
              </div>
            )}
            <div className="pvscroll">
              {pv === "Package" && step === 2 && (
                <div className="apaper" style={{ fontSize: 12 * zoom / 100 }}>
                  <div className="lh"><b>{f.provider}</b><div>{f.address}</div><div>{f.phone}</div></div>
                  <div className="ltxt">{`Date: ${f.date}\nTo: ${f.payer}, Appeals / Provider Disputes\n\n`}{letterOk ? L.text : "Drafting the letter..."}</div>
                </div>
              )}
              {pv === "Package" && step === 3 && (
                <div className="apaper form" style={{ fontSize: 12 * zoom / 100 }}>
                  <div className="ftitle"><b>{f.payer}</b><div>{formType}</div><div className="muted">Completion of this form is mandatory. Attach the documents that support your request.</div></div>
                  <div className="pgrid">
                    {[["Today's date", f.date], ["Plan", f.plan], ["Provider name", f.provider], ["TIN / NPI", f.tin], ["Contact name and title", f.contact], ["Contact phone", f.phone], ["Contact address", f.address, 1], ["Claim ID(s)", f.claimIds, 1], ["Service date(s)", f.service], ["Remittance date(s)", f.remit], ["CPT codes disputed", f.cpt], ["Amount in dispute", f.disputed], ["Contract reference", f.contractRef, 1]].map(([k, v, w]) => <div key={k} className={"pc" + (w ? " w" : "")}><span>{k}</span>{v}</div>)}
                  </div>
                  <div className="pc w tall"><span>Explanation of your request</span>{f.explain}</div>
                  <div className="muted">Submit through the {f.payer} provider portal. Keep a copy for your records.</div>
                </div>
              )}
              {pv === "Claim Details" && (
                <div className="tblwrap"><table className="tbl compact"><thead><tr><th>Claim</th><th>Service date</th><th className="r">Contracted</th><th className="r">Paid</th><th className="r">Shortfall</th></tr></thead>
                  <tbody>{active.claims.map((c) => <tr key={c.id}><td className="b">{c.id}</td><td>{mdy(c.dos)}</td><td className="r">{fmt(c.expected)}</td><td className="r">{fmt(c.paid)}</td><td className="r neg">{fmt(c.variance)}</td></tr>)}</tbody></table></div>
              )}
              {pv === "Documentation" && (
                <div className="tblwrap"><table className="tbl compact"><thead><tr><th>File</th><th>Category</th></tr></thead>
                  <tbody>{chosen.map((d) => <tr key={d.id}><td><Chip tone={kindOf(d.name)[1]}>{kindOf(d.name)[0]}</Chip> {d.name}</td><td>{d.cat}</td></tr>)}</tbody></table></div>
              )}
            </div>
          </div>
        </div>
      )}

          </div>
        </div>
      )}

      {step === 4 && (
        <div className="flowbody"><div className="apcol">
          <AiBanner title={doneCount === 4 ? "Everything is ready to submit" : "Finish the checklist before you submit"}>
            {items.length} {items.length > 1 ? "appeals" : "appeal"} | Disputed <b>{fmt(disputed)}</b> | Expected recovery <b>{fmt(recover)}</b> | Checklist <b>{doneCount} of 4</b>
          </AiBanner>
          <ACard title="Checklist">
            <div className="check">{checklist.map(([k, ok]) => <div key={k} className="crow2">{ok ? <CheckCircle2 size={16} className="okc" /> : <AlertTriangle size={16} className="warnc" />}<span>{k}</span></div>)}</div>
          </ACard>
          <ACard title="Package contents">
            <div className="tblwrap"><table className="tbl compact"><thead><tr><th>Packet</th><th className="r">Claims</th><th className="r">Disputed</th><th>Letter</th><th>Payer form</th><th className="r">Documents</th></tr></thead>
              <tbody>{groups.map((g) => { const lt = letters[g.key]; return (
                <tr key={g.key}><td className="b">{g.master}, {PATTERN[g.pattern] ? PATTERN[g.pattern].short : "Underpaid"}</td><td className="r">{g.claims.length}</td><td className="r">{fmt(r2(g.claims.reduce((s, c) => s + c.variance, 0)))}</td>
                  <td>{type === "docs" ? <Chip tone="grey">Not included</Chip> : skipped[2] ? <Chip tone="amber">Skipped</Chip> : lt ? <Chip tone="moss">Ready</Chip> : <Chip tone="grey">Template</Chip>}</td>
                  <td>{type === "docs" ? <Chip tone="grey">Not included</Chip> : skipped[3] ? <Chip tone="amber">Skipped</Chip> : <Chip tone="moss">Ready</Chip>}</td>
                  <td className="r">{chosen.filter((d) => !d.claim || g.claims.some((c) => c.id === d.claim)).length}</td></tr>); })}</tbody></table></div>
          </ACard>
          <ACard title="Submission">
            <div className="kv2">{[["Method", "Payer portal (simulated)"], ["Response due", "Within 30 days"], ["Earliest deadline", soonest ? mdy(soonest.deadline) + " (" + soonest.daysLeft + " days)" : "n/a"], ["Tracking", "Appeals page, per claim"]].map(([k, v]) => <React.Fragment key={k}><span className="k2">{k}</span><span className="v2">{v}</span></React.Fragment>)}</div>
          </ACard>
        </div></div>
      )}
    </div>
  );
}

/* ============================================================
   Appeals tracking
   ============================================================ */
/* ============================================================
   Analytics
   ============================================================ */
const BENCH = { "Cascadia Mutual Health": { lo: 2.8, med: 4.6, hi: 7.4 }, "Summit Care Alliance": { lo: 3.5, med: 5.9, hi: 9.2 }, "Keystone Health Partners": { lo: 5.0, med: 8.4, hi: 12.5 } };
const PEER_RATE = 5.9;
const PEER_PCT_MEDICARE = { Commercial: 112, Medicare: 98, Medicaid: 76 };
const D_RANGES = [["30", "Last 30 days"], ["90", "Last 90 days"], ["180", "Last 6 months"], ["365", "Last 12 months"]];
const D_TEAL = "#9AE0D2", D_GREY = "#D6D6D6";
const CAUSES = [["escalator", "Escalator not applied", "#9AE0D2"], ["pta", "PTA rate reduced", "#F2B66D"], ["bundling", "Payer edit (CO-97)", "#B7A6E8"], ["flatshort", "Paid below the flat visit rate", "#8EC5F5"], ["capold", "Old visit cap applied", "#F5A3A3"], ["mpprprimary", "MPPR cut the primary unit", "#C9DE8A"], ["workhard", "Work hardening hour missing", "#E9C2F2"], ["unitcut", "Paid 3 units, not 4", "#A8D8C8"], ["mpprorder", "MPPR applied before the unit limit", "#F4D58D"]];
const REASON_NEXT = { escalator: "Appeal: contract escalator not applied", pta: "Appeal: PTA rate reduced", bundling: "Review payer edit (CO-97)", flatshort: "Appeal: paid below the flat visit rate", capold: "Appeal: old visit cap applied", mpprprimary: "Appeal: MPPR cut the primary unit", workhard: "Appeal: work hardening hour missing", unitcut: "Appeal: paid 3 units, not 4", mpprorder: "Appeal: MPPR applied before the unit limit" };
const fmtK = (n) => (n >= 1e6 ? "$" + (n / 1e6).toFixed(1) + "M" : n >= 1e4 ? "$" + Math.round(n / 1e3) + "K" : n >= 1e3 ? "$" + (n / 1e3).toFixed(1) + "K" : "$" + Math.round(n));
const shortDate = (s) => new Date(s + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" });
const monthEndOf = (s) => `${s.slice(0, 8)}${String(new Date(+s.slice(0, 4), +s.slice(5, 7), 0).getDate()).padStart(2, "0")}`;
function bucketize(start, end, gran, withYear) {
  const out = []; let cur = start;
  while (cur <= end) {
    if (gran === "month") {
      const me = monthEndOf(cur), e = me < end ? me : end, d = new Date(cur + "T12:00:00");
      out.push({ s: cur, e, label: d.toLocaleDateString("en-US", { month: "short" }) + (withYear ? " '" + String(d.getFullYear()).slice(2) : ""), partial: false });
      cur = addDays(me, 1);
    } else {
      const dow = new Date(cur + "T12:00:00").getDay(), toMon = ((8 - dow) % 7) || 7;
      let e = addDays(cur, toMon - 1); if (e > end) e = end;
      out.push({ s: cur, e, label: shortDate(cur), partial: false });
      cur = addDays(e, 1);
    }
  }
  const l = out[out.length - 1];
  if (l) l.partial = gran === "month" ? l.e < monthEndOf(l.s) : daysBetween(l.s, l.e) < 6;
  return out;
}
function computeDash(claims, cfg) {
  const end = TODAY, start = addDays(end, -(cfg.days - 1)), pEnd = addDays(start, -1), pStart = addDays(pEnd, -(cfg.days - 1));
  const dateOf = (d) => (cfg.basis === "dos" ? d.dos : d.remitDate);
  const kinds = [...new Set(cfg.filters.map((f) => f.k))];
  const pass = (d) => kinds.every((k) => cfg.filters.filter((f) => f.k === k).some((f) => (k === "payer" ? d.master === f.v : k === "group" ? d.group === f.v : d.facility === f.v)));
  const pool = claims.filter((d) => d.status !== "no_contract").filter(pass);
  const inR = (d, s, e) => { const x = dateOf(d); return x >= s && x <= e; };
  const cur = pool.filter((d) => inR(d, start, end)), prv = pool.filter((d) => inR(d, pStart, pEnd));
  const under = (a) => a.filter((d) => d.status === "underpaid");
  const rate = (a) => (a.length ? (under(a).length / a.length) * 100 : null);
  const dollars = (a) => r2(under(a).reduce((s, d) => s + d.variance, 0));
  const decidedAll = pool.filter((d) => d.appeal && (d.appeal.status === "Won" || d.appeal.status === "Denied"));
  const decDate = (d) => d.appeal.resp || TODAY;
  const dcur = decidedAll.filter((d) => decDate(d) >= start && decDate(d) <= end), dprev = decidedAll.filter((d) => decDate(d) >= pStart && decDate(d) <= pEnd);
  const wr = (a) => (a.length ? (a.filter((d) => d.appeal.status === "Won").length / a.length) * 100 : null);
  const cb = bucketize(start, end, cfg.gran, cfg.days > 200), pb = bucketize(pStart, pEnd, cfg.gran, cfg.days > 200);
  const n = cb.length;
  const series = Array.from({ length: n }, (_, i) => {
    const c = cb[i], p = pb[i];
    const ca = c ? cur.filter((d) => inR(d, c.s, c.e)) : [], pa = p ? prv.filter((d) => inR(d, p.s, p.e)) : [];
    const wa = c ? dcur.filter((d) => decDate(d) >= c.s && decDate(d) <= c.e) : [], wp = p ? dprev.filter((d) => decDate(d) >= p.s && decDate(d) <= p.e) : [];
    return { label: c.label, winCur: wa.length >= 3 ? r2(wr(wa)) : null, winPrev: wp.length >= 3 ? r2(wr(wp)) : null, rateCur: c && ca.length >= (c.partial ? 1 : 8) ? r2(rate(ca)) : null, ratePrev: p && pa.length >= (p.partial ? 1 : 8) ? r2(rate(pa)) : null, dolCur: c ? dollars(ca) : null, dolPrev: p ? dollars(pa) : null, partial: !!c && c.partial && i === cb.length - 1 };
  });
  // recovery pipeline over its own range
  const pDays = cfg.pipeDays || cfg.days, pStartD = addDays(end, -(pDays - 1));
  const pc = pool.filter((d) => inR(d, pStartD, end));
  const u = under(pc), appealed = u.filter((d) => d.appeal), won = appealed.filter((d) => d.appeal.status === "Won"), denied = appealed.filter((d) => d.appeal.status === "Denied"), pending = appealed.filter((d) => d.appeal.status === "Submitted");
  const unworked = u.filter((d) => !d.appeal), lost = unworked.filter((d) => d.daysLeft < 0), open = unworked.filter((d) => d.daysLeft >= 0);
  const sum = (a) => r2(a.reduce((s, d) => s + d.variance, 0));
  const pipeline = { detected: [u.length, sum(u)], appealed: [appealed.length, sum(appealed)], won: [won.length, sum(won)], pending: [pending.length, sum(pending)], denied: [denied.length, sum(denied)], lost: [lost.length, sum(lost)], open: [open.length, sum(open)], winRate: won.length + denied.length ? (won.length / (won.length + denied.length)) * 100 : null };
  const wonC = dcur.filter((d) => d.appeal.status === "Won");
  const win = { cur: wr(dcur), prev: wr(dprev), decided: dcur.length, won: wonC.length, denied: dcur.length - wonC.length, recovered: r2(wonC.reduce((s, d) => s + d.variance, 0)), avgDays: dcur.length ? Math.round(dcur.reduce((s, d) => s + daysBetween(d.appeal.on, decDate(d)), 0) / dcur.length) : null };
  // deadlines, for everything still open today
  const openNow = under(pool).filter((d) => !d.appeal);
  const within = (n2) => openNow.filter((d) => d.daysLeft >= 0 && d.daysLeft <= n2);
  const weeks = Array.from({ length: 12 }, (_, w) => { const a = openNow.filter((d) => d.daysLeft >= 0 && Math.floor(d.daysLeft / 7) === w); return { label: w === 0 ? "This week" : "In " + w + "w", n: a.length, dollars: sum(a) }; });
  const deadlines = { d30: [within(30).length, sum(within(30))], d60: [within(60).length, sum(within(60))], d90: [within(90).length, sum(within(90))], lost: [openNow.filter((d) => d.daysLeft < 0).length, sum(openNow.filter((d) => d.daysLeft < 0))], weeks };
  // by dimension
  const dims = {
    payer: (d) => d.master, group: (d) => d.group, facility: (d) => d.facility, reason: (d) => (CAUSES.find((c) => c[0] === d.pattern) || [0, "Other"])[1],
  };
  const byDim = {};
  Object.entries(dims).forEach(([k, fn]) => {
    const m = {};
    cur.forEach((d) => { const key = fn(d); const o = m[key] || (m[key] = { name: key, escalator: 0, pta: 0, bundling: 0, total: 0, claims: 0, under: 0 }); o.claims++; if (d.status === "underpaid") { o.under++; o.total = r2(o.total + d.variance); o[d.pattern] = r2((o[d.pattern] || 0) + d.variance); } });
    byDim[k] = Object.values(m).filter((o) => o.total > 0).sort((a, b) => b.total - a.total).map((o) => ({ ...o, rate: r2((o.under / o.claims) * 100) }));
  });
  const peers = Object.entries(cur.reduce((m, d) => { (m[d.master] = m[d.master] || []).push(d); return m; }, {})).map(([k, a]) => ({ k, rate: rate(a), n: a.length, b: BENCH[k] })).filter((x) => x.b);
  const avgVar = u.length ? sum(u) / u.length : 0;
  return { start, end, cur, prv, win, pipeStart: pStartD, series, hasPrev: prv.length > 0, rateCur: rate(cur), ratePrev: rate(prv), dolCur: dollars(cur), dolPrev: dollars(prv), pipeline, deadlines, byDim, peers, perPct: 0.01 * 6750000 * avgVar, pool };
}
const InfoTip = ({ text }) => <span className="infotip" tabIndex={0} role="img" aria-label={text} data-tip={text}><Info size={14} /></span>;
function GoalPop({ value, unit, onSave }) {
  const [open, setOpen] = useState(false);
  const [v, setV] = useState("");
  const ref = usePop(open, () => setOpen(false));
  return (
    <div className="popwrap" ref={ref}>
      <button className="link" onClick={() => { setV(value != null ? String(value) : ""); setOpen(!open); }}>{value != null ? "Edit goal" : "Set goal"}</button>
      {open && (
        <div className="pop goalp" role="dialog" aria-label="Set goal">
          <label className="fld wide"><span>Goal ({unit})</span><input autoFocus inputMode="decimal" value={v} onChange={(e) => setV(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { const n = parseFloat(v); onSave(isNaN(n) ? null : n); setOpen(false); } }} /></label>
          <div className="sv-b"><button className="btn" onClick={() => { onSave(null); setOpen(false); }}>Clear</button><button className="btn primary" onClick={() => { const n = parseFloat(v); onSave(isNaN(n) ? null : n); setOpen(false); }}>Save goal</button></div>
        </div>
      )}
    </div>
  );
}
function DCard({ title, info, subtitle, right, children, wide, id, onOpen }) {
  const tap = (e) => { if (onOpen && !e.target.closest("button, select, input, label, a, .popwrap, .infotip")) onOpen(); };
  return (
    <section className={"dcard" + (wide ? " wide" : "") + (onOpen ? " opens" : "")} aria-label={title} data-card={id} onClick={onOpen ? tap : undefined}>
      <div className="dc-h"><div><div className="dc-t">{title}{info && <InfoTip text={info} />}</div><div className="dc-s">{subtitle}</div></div>{right}</div>
      <div className="dc-b">{children}</div>
    </section>
  );
}
const DLegend = ({ items }) => <div className="dlegend">{items.map(([c, l]) => <span key={l}><i style={{ background: c }} />{l}</span>)}</div>;
const ChartTip = ({ active, payload, label, f, names }) => (active && payload && payload.length ? (
  <div className="ctip"><div className="b">{label}</div>{payload.filter((p) => p.value != null).map((p) => <div key={p.dataKey} className="crow3"><i style={{ background: p.color || p.fill }} />{(names && names[p.dataKey]) || p.name}<b>{f(p.value)}</b></div>)}</div>
) : null);
const HatchDefs = () => <defs><pattern id="hatch" patternUnits="userSpaceOnUse" width="6" height="6" patternTransform="rotate(45)"><rect width="3" height="6" fill={D_TEAL} /></pattern></defs>;
const dChange = (cur, prev, kind, label) => {
  if (cur == null || prev == null) return { dir: null, text: "No earlier data to compare" };
  const d = kind === "pts" ? cur - prev : prev ? ((cur - prev) / prev) * 100 : 0;
  const unit = kind === "pts" ? "points" : "%";
  return { dir: d < 0 ? "down" : "up", text: `${Math.abs(d).toFixed(1)}${kind === "pts" ? " " : ""}${unit} ${d < 0 ? "decrease" : "increase"} vs ${label}` };
};
const Chg = ({ c }) => <div className="dc-chg">{c.dir === "down" ? <ArrowDown size={14} /> : c.dir === "up" ? <ArrowUp size={14} /> : null}{c.text}</div>;
const PillSelect = ({ value, onChange, options, label }) => (
  <label className="dpill" aria-label={label}><select value={value} onChange={(e) => onChange(e.target.value)} aria-label={label}>{options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select><ChevronDown size={14} /></label>
);

const DASHES = [["underpayments", "Underpayments", "Underpayment rate and dollars over time, recovery, deadlines, and how you compare with similar practices."], ["financial", "Financial Health", "Days in A/R, gross charges, payments posted, and payments by CPT code."], ["operations", "Practice Operations", "Visits, cancellations, and provider utilization."]];


/* Click into the underpaid tiles: the claims behind the number, and what the contracts say */
const DRILL_GROUPS = [["payer", "Payer", "Payers"], ["group", "Line of business", "Lines of business"], ["facility", "Facility", "Facilities"]];
const DEFS = {
  rate: ["The share of claims that were paid below the amount the contract says they should be paid, out of the claims that could be checked against a contract on file.", "Underpaid claims divided by claims with a contract on file, in the period you picked. A claim is underpaid when the payment on the 835 is $0.01 or more below the expected allowed amount. Expected allowed is the contracted rate, adjusted by the rules you have created."],
  dollars: ["The total shortfall between what the contracts say should have been paid and what payers actually paid, across the underpaid claims.", "The sum of expected allowed minus paid for every underpaid claim in the period you picked."],
};
function UnderDrill({ which, card, D, terms, termTone, sub, filters, onOpenClaims, onOpenClaim }) {
  const [grp, setGrp] = useState("payer");
  const [pick, setPick] = useState(null);
  const [q1, setQ1] = useState(""), [s1, setS1] = useState(false);
  const [q2, setQ2] = useState(""), [s2, setS2] = useState(false);
  const [defOpen, setDefOpen] = useState(true);
  const keyOf = { payer: (d) => d.master, group: (d) => d.group, facility: (d) => d.facility }[grp];
  const label = DRILL_GROUPS.find((x) => x[0] === grp);
  const under = D.cur.filter((d) => d.status === "underpaid");
  const totals = {}; D.cur.forEach((d) => { const k = keyOf(d); totals[k] = (totals[k] || 0) + 1; });
  const dollars = r2(under.reduce((s, d) => s + d.variance, 0));
  const groups = [];
  under.forEach((d) => { const k = keyOf(d); let g = groups.find((x) => x.key === k); if (!g) { g = { key: k, n: 0, amount: 0 }; groups.push(g); } g.n++; g.amount = r2(g.amount + d.variance); });
  groups.forEach((g) => { g.rate = (g.n / totals[g.key]) * 100; g.share = dollars ? (g.amount / dollars) * 100 : 0; });
  groups.sort((a, b) => b.amount - a.amount);
  const shownGroups = groups.filter((g) => !q1 || g.key.toLowerCase().includes(q1.toLowerCase()));
  const list = under.filter((d) => !pick || keyOf(d) === pick).filter((d) => !q2 || (d.id + d.name + d.master + d.plan + d.facility + d.group).toLowerCase().includes(q2.toLowerCase())).sort((a, b) => b.variance - a.variance);
  const COLS = [["id", "Claim ID"], ["status", "Status"], ["ins", "Insurances"], ["group", "Line of business"], ["facility", "Facility"], ["dos", "Date of Service"], ["expected", "Expected"], ["paid", "Paid (835)"], ["variance", "Variance"], ["by", "Appeal by"]];
  const R = ["expected", "paid", "variance"];
  const cell = (k, d) => (k === "id" ? <span className="clid">{d.id}</span> : k === "status" ? <StatusPill st={claimStatus(d)} /> : k === "ins" ? d.plan : k === "group" ? d.group : k === "facility" ? d.facility : k === "dos" ? mdy(d.dos) : k === "expected" ? fmt(d.expected) : k === "paid" ? fmt(d.paid) : k === "variance" ? <span className="neg b">-{fmt(d.variance)}</span> : (d.appeal ? <span className="muted">Appealed</span> : <span className={d.daysLeft < 0 ? "neg" : d.daysLeft <= 30 ? "warn" : ""}>{d.daysLeft < 0 ? "Closed" : d.daysLeft + " days"}</span>));
  const apiFilters = [{ k: "status", v: "Underpaid" }, ...filters];
  return (
    <div className="split">
      <div className="sp-l">
        {card}
        <section className="dcard" aria-label="Breakdown" data-card="breakdown">
          <div className="dc-h"><div className="dc-t">Underpaid by {label[1].toLowerCase()} for this period</div>
            <button className="icon" aria-label="Search the breakdown" onClick={() => { setS1(!s1); setQ1(""); }}><Search size={18} /></button></div>
          <div className="dc-b">
            {s1 && <input className="sp-search" autoFocus placeholder={"Search " + label[2].toLowerCase()} aria-label="Search the breakdown" value={q1} onChange={(e) => setQ1(e.target.value)} />}
            <div className="dr-grp"><span className="muted">Group by</span><div className="seg">{DRILL_GROUPS.map(([k, l]) => <button key={k} className={grp === k ? "on" : ""} onClick={() => { setGrp(k); setPick(null); }}>{l}</button>)}</div></div>
            <table className="tbl sp-tbl">
              <thead><tr><th>{label[2]}</th><th className="r">Underpaid</th><th className="r">Claims</th><th className="r">% of claims</th><th className="r">Share</th></tr></thead>
              <tbody>
                {shownGroups.map((g) => <tr key={g.key} className={"pickrow" + (pick === g.key ? " picked" : "")} onClick={() => setPick(pick === g.key ? null : g.key)}><td className="b">{g.key}</td><td className="r">{fmt(g.amount)}</td><td className="r">{g.n}</td><td className="r">{g.rate.toFixed(1)}%</td><td className="r">{g.share.toFixed(0)}%</td></tr>)}
                {!shownGroups.length && <tr><td colSpan={5} className="empty">Nothing matches.</td></tr>}
              </tbody>
            </table>
          </div>
        </section>
        <DCard id="terms" wide title="Contract terms and what you actually collect" info="The contracted rate as a percent of the Medicare fee schedule, against similar practices, and the share of the contracted amount that payers actually paid." subtitle={sub + " \u00b7 Peer figures are illustrative"}>
          <div className="tblwrap"><table className="tbl">
            <thead><tr><th>Payer and plan</th><th>Contract</th><th className="r">% of Medicare</th><th className="r">Peers</th><th>Terms</th><th className="r">Paid vs contract</th><th>Result</th></tr></thead>
            <tbody>{terms.map((x) => { const [tone, lab] = termTone(x); const under2 = x.real != null && x.real < 99; return (
              <tr key={x.key}><td className="b">{x.payer}<span className="sub">{x.plan}</span></td><td>{x.number}</td><td className="r">{x.pct == null ? "n/a" : x.pct.toFixed(0) + "%"}</td><td className="r">{x.peer}%</td>
                <td>{x.chips.map((c) => <Chip key={c} tone="grey">{c}</Chip>)}</td><td className="r">{x.real == null ? "n/a" : x.real.toFixed(1) + "%"}</td>
                <td><Chip tone={tone}>{lab}</Chip>{under2 && <Chip tone="rust">Paid below contract</Chip>}</td></tr>); })}</tbody></table></div>
        </DCard>
        <section className="dcard" aria-label="Definition and calculation">
          <button className="dc-h defh" aria-expanded={defOpen} onClick={() => setDefOpen(!defOpen)}><span className="dc-t">Definition &amp; calculation</span>{defOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}</button>
          {defOpen && <div className="dc-b defb"><div className="defk">Definition</div><p>{DEFS[which][0]}</p><div className="defk">Calculation</div><p>{DEFS[which][1]}</p></div>}
        </section>
      </div>
      <div className="sp-r">
        <section className="dcard sp-claims" aria-label="Underpaid claims" data-card="claims">
          <div className="dc-h sp-ch">
            <div className="dc-t">Underpaid claims for this period</div>
            <div className="row gap">
              <button className="pillbtn primary" onClick={() => onOpenClaims(apiFilters)}>View Claims</button>
              <button className="icon" aria-label="Search the claims" onClick={() => { setS2(!s2); setQ2(""); }}><Search size={18} /></button>
              <button className="pillbtn accent" onClick={() => { downloadCsv("underpaid_claims.csv", COLS.map(([, l]) => l), list.map((d) => [d.id, claimStatus(d).label, d.plan, d.group, d.facility, mdy(d.dos), fmt(d.expected), fmt(d.paid), fmt(d.variance), d.appeal ? "Appealed" : d.daysLeft < 0 ? "Closed" : d.daysLeft + " days"])); }}><Download size={14} />Download</button>
            </div>
          </div>
          {(s2 || pick) && (
            <div className="sp-bar">
              {s2 && <input className="sp-search" autoFocus placeholder="Search claims" aria-label="Search the claims" value={q2} onChange={(e) => setQ2(e.target.value)} />}
              {pick && <span className="fchip2"><span className="fc-f">{label[1]}</span><span className="fc-v" style={{ cursor: "default" }}>{pick}</span><button className="fc-x" aria-label="Clear the selected group" onClick={() => setPick(null)}><X size={14} /></button></span>}
            </div>
          )}
          <div className="sp-scroll">
            <table className="cltbl">
              <thead><tr>{COLS.map(([k, l]) => <th key={k} className={R.includes(k) ? "r" : ""}>{l}</th>)}</tr></thead>
              <tbody>
                {list.map((d) => <tr key={d.id} className="clrow" onClick={() => onOpenClaim(d.id)}>{COLS.map(([k]) => <td key={k} className={R.includes(k) ? "r" : ""}>{cell(k, d)}</td>)}</tr>)}
                {!list.length && <tr><td colSpan={COLS.length} className="empty">No underpaid claims match.</td></tr>}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}

function DashboardsPage({ claims, contracts, goals, setGoals, dash, setDash, onOpenClaims, onOpenClaim, toast }) {
  const [days, setDays] = useState("180");
  const [basis, setBasis] = useState("post");
  const [gran, setGran] = useState("month");
  const [compare, setCompare] = useState("prev");
  const [dim, setDim] = useState("payer");
  const [pipeDays, setPipeDays] = useState("180");
  const [drill, setDrill] = useState(null);
  const [filters, setFilters] = useState([]);
  const [fOpen, setFOpen] = useState(false);
  const fRef = usePop(fOpen, () => setFOpen(false));
  const nDays = parseInt(days, 10);
  const granOk = nDays <= 30 ? ["week"] : nDays <= 90 ? ["week", "month"] : ["month"];
  const g = granOk.includes(gran) ? gran : granOk[0];
  const D = useMemo(() => computeDash(claims, { days: nDays, basis, gran: g, filters, pipeDays: parseInt(pipeDays, 10) }), [claims, nDays, basis, g, filters, pipeDays]);

  if (!dash) return (
    <div className="dpage">
      <div className="dhead"><div className="dbc"><span className="b">Dashboards</span></div></div>
      <div className="dlist">
        {DASHES.map(([k, l, d]) => <button key={k} className="dli" onClick={() => (k === "underpayments" ? setDash(k) : toast("Not part of this demo"))}><div className="b15">{l}</div><div className="muted">{d}</div></button>)}
      </div>
    </div>
  );

  const rangeLabel = (D_RANGES.find((r) => r[0] === days) || D_RANGES[0])[1];
  const sub = `${rangeLabel} \u00b7 ${shortDate(D.start)} \u2014 ${shortDate(D.end)}`;
  const prevLabel = nDays <= 31 ? "previous month" : "previous period";
  const peersMode = compare === "peers";
  const series = D.series.map((s) => ({ ...s, ratePrev: peersMode ? PEER_RATE : s.ratePrev }));
  const W = D.win;
  const winChg = dChange(W.cur, W.prev, "pts", prevLabel);
  const rateChg = peersMode ? dChange(D.rateCur, PEER_RATE, "pts", "peer median") : dChange(D.rateCur, D.ratePrev, "pts", prevLabel);
  const dolChg = dChange(D.dolCur, D.dolPrev, "pct", prevLabel);
  const showPrev = peersMode || D.hasPrev;
  const rateName = peersMode ? "Peer median" : prevLabel[0].toUpperCase() + prevLabel.slice(1);
  const goalR = goals.rate, goalD = goals.dollars;
  const addFilter = (k, v) => { if (!filters.some((f) => f.k === k && f.v === v)) setFilters([...filters, { k, v }]); setFOpen(false); };
  const fopts = [["group", "Payer class", [...new Set(claims.map((c) => c.group))]], ["payer", "Payer", [...new Set(claims.map((c) => c.master))]], ["facility", "Facility", [...new Set(claims.map((c) => c.facility))]]];
  const fLabel = (k) => (fopts.find((o) => o[0] === k) || [0, k])[1];
  const P = D.pipeline, DL = D.deadlines;
  const openDim = (name) => {
    const f = [{ k: "status", v: "Underpaid" }];
    if (dim === "payer") f.push({ k: "payer", v: name }); else if (dim === "group") f.push({ k: "group", v: name }); else if (dim === "facility") f.push({ k: "facility", v: name });
    else { const c = CAUSES.find((x) => x[1] === name); if (c) f.push({ k: "next", v: REASON_NEXT[c[0]] }); }
    onOpenClaims(f);
  };
  const dimOpts = [["payer", "Payer"], ["group", "Payer class"], ["facility", "Facility"], ["reason", "Reason"]];
  const rows = D.byDim[dim] || [];
  const escTot = D.cur.filter((d) => d.status === "underpaid" && d.pattern === "escalator").reduce((s, d) => s + d.variance, 0);
  const escShare = D.dolCur ? (escTot / D.dolCur) * 100 : 0;
  // contract terms against what is actually paid
  const terms = [];
  contracts.filter((c) => c.kind !== "generic").forEach((c) => c.plans.forEach((p) => {
    const rs = c.rows.filter((r) => r.plan === p.plan && /^\d{5}$/.test(r.cpt) && r.base != null);
    const on = { [c.id + ":escalator"]: true, [c.id + ":pta"]: true };
    const pct = rs.length ? (rs.reduce((s, r) => s + calcUnit(r, c, TODAY, on, false).amount / FS_MEDICARE[r.cpt], 0) / rs.length) * 100 : null;
    const cl = D.cur.filter((d) => d.contractId === c.id && d.plan === p.plan);
    const exp = cl.reduce((s, d) => s + (d.expected || 0), 0), paid = cl.reduce((s, d) => s + d.paid, 0);
    const peer = PEER_PCT_MEDICARE[p.payerGroup];
    const chips = []; if (c.escalatorPct && rs.some((r) => r.escalates)) chips.push(`Escalator +${c.escalatorPct}%`); if (c.ptaPct != null && c.ptaPct < 100) chips.push(`PTA at ${c.ptaPct}%`); 
    terms.push({ key: c.id + p.plan, payer: c.masterPayer, plan: p.plan, group: p.payerGroup, number: c.number, pct, peer, chips, exp, paid, real: exp ? (paid / exp) * 100 : null, n: cl.length });
  }));
  const termTone = (x) => (x.pct == null ? ["grey", "Per visit rate"] : x.pct >= x.peer + 2 ? ["moss", "Above peers"] : x.pct >= x.peer - 2 ? ["grey", "In line"] : ["rust", "Below peers"]);

  const rateCard = (open) => (
    <DCard id="rate" onOpen={open ? () => setDrill("rate") : null} title="Underpayment rate" info="Claims paid below the contracted amount, divided by claims that could be checked against a contract on file." subtitle={sub} right={<GoalPop value={goalR} unit="%" onSave={(v) => setGoals({ ...goals, rate: v })} />}>
      <div className="dc-top">
        <div>{open ? <button className="dc-big dc-click" aria-label="View underpaid claims" onClick={() => setDrill("rate")}>{D.rateCur == null ? "n/a" : D.rateCur.toFixed(1) + "%"}<ChevronRight size={20} /></button> : <div className="dc-big">{D.rateCur == null ? "n/a" : D.rateCur.toFixed(1) + "%"}</div>}<Chg c={rateChg} />{goalR != null && D.rateCur != null && <div className="dc-goal">Goal {goalR}%: {D.rateCur <= goalR ? "on track" : (D.rateCur - goalR).toFixed(1) + " points above"}</div>}</div>
        <div className="dc-pills"><PillSelect label="Group by" value={g} onChange={setGran} options={granOk.map((x) => [x, x === "week" ? "Weekly" : "Monthly"])} /><PillSelect label="Compare with" value={compare} onChange={setCompare} options={[["prev", "vs " + prevLabel], ["peers", "vs peer median"]]} /></div>
      </div>
      <div className="dc-ct">Underpayment rate trend</div>
      <DLegend items={[...(showPrev ? [[D_GREY, rateName]] : []), [D_TEAL, rangeLabel]]} />
      <div className="dchart">
        <ResponsiveContainer width="100%" height={230}>
          <BarChart data={series} margin={{ top: 8, right: 8, left: 0, bottom: 0 }} barGap={2} barCategoryGap="24%">
            <HatchDefs /><CartesianGrid vertical={false} stroke="rgba(0,0,0,.08)" />
            <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "#737373" }} />
            <YAxis tickLine={false} axisLine={false} width={40} tick={{ fontSize: 12, fill: "#737373" }} tickFormatter={(v) => v + "%"} />
            <Tooltip cursor={{ fill: "#f5f5f5" }} content={<ChartTip f={(v) => v.toFixed(1) + "%"} names={{ ratePrev: rateName, rateCur: rangeLabel }} />} />
            {goalR != null && <ReferenceLine y={goalR} stroke="#1f1f1f" strokeDasharray="4 4" />}
            {showPrev && <Bar dataKey="ratePrev" fill={D_GREY} radius={[2, 2, 0, 0]} isAnimationActive={false} />}
            <Bar dataKey="rateCur" fill={D_TEAL} radius={[2, 2, 0, 0]} isAnimationActive={false}>{series.map((s, i) => <Cell key={i} fill={s.partial ? "url(#hatch)" : D_TEAL} stroke={s.partial ? D_TEAL : undefined} />)}</Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="dc-note">{escShare > 0 ? `Cascadia not applying its ${(contracts.find((c) => c.id === "cascadia") || {}).escalatorPct || 2.5}% rate increase is ${escShare.toFixed(0)}% of the shortfall in this period.` : "Rate is claims paid below the contracted amount over claims that could be checked against a contract."}</div>
    </DCard>
  );
  const dollarsCard = (open) => (
    <DCard id="dollars" onOpen={open ? () => setDrill("dollars") : null} title="Underpaid dollars" info="The shortfall between the contracted amount and what the payer paid, summed across underpaid claims." subtitle={sub} right={<GoalPop value={goalD} unit="$" onSave={(v) => setGoals({ ...goals, dollars: v })} />}>
      <div className="dc-top">
        <div>{open ? <button className="dc-big dc-click" aria-label="View underpaid claims" onClick={() => setDrill("dollars")}>{fmt(D.dolCur, 0)}<ChevronRight size={20} /></button> : <div className="dc-big">{fmt(D.dolCur, 0)}</div>}<Chg c={dolChg} />{goalD != null && <div className="dc-goal">Goal {fmt(goalD, 0)}: {D.dolCur <= goalD ? "on track" : fmt(D.dolCur - goalD, 0) + " above"}</div>}</div>
        <div className="dc-pills"><PillSelect label="Group by" value={g} onChange={setGran} options={granOk.map((x) => [x, x === "week" ? "Weekly" : "Monthly"])} /></div>
      </div>
      <div className="dc-ct">Underpaid dollars trend</div>
      <DLegend items={[...(D.hasPrev ? [[D_GREY, prevLabel[0].toUpperCase() + prevLabel.slice(1)]] : []), [D_TEAL, rangeLabel]]} />
      <div className="dchart">
        <ResponsiveContainer width="100%" height={230}>
          <BarChart data={D.series} margin={{ top: 8, right: 8, left: 0, bottom: 0 }} barGap={2} barCategoryGap="24%">
            <HatchDefs /><CartesianGrid vertical={false} stroke="rgba(0,0,0,.08)" />
            <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "#737373" }} />
            <YAxis tickLine={false} axisLine={false} width={48} tick={{ fontSize: 12, fill: "#737373" }} tickFormatter={fmtK} />
            <Tooltip cursor={{ fill: "#f5f5f5" }} content={<ChartTip f={(v) => fmt(v)} names={{ dolPrev: prevLabel[0].toUpperCase() + prevLabel.slice(1), dolCur: rangeLabel }} />} />
            {goalD != null && <ReferenceLine y={goalD} stroke="#1f1f1f" strokeDasharray="4 4" />}
            {D.hasPrev && <Bar dataKey="dolPrev" fill={D_GREY} radius={[2, 2, 0, 0]} isAnimationActive={false} />}
            <Bar dataKey="dolCur" fill={D_TEAL} radius={[2, 2, 0, 0]} isAnimationActive={false}>{D.series.map((s, i) => <Cell key={i} fill={s.partial ? "url(#hatch)" : D_TEAL} stroke={s.partial ? D_TEAL : undefined} />)}</Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="dc-note amber2">At ATI volume of about 6.75M claims a year, each 1% of claims underpaid by this average ({fmt(D.cur.length ? D.cur.filter((d) => d.status === "underpaid").reduce((s, d) => s + d.variance, 0) / Math.max(1, D.cur.filter((d) => d.status === "underpaid").length) : 0)}) is worth about {fmtK(D.perPct)} a year. Illustrative.</div>
    </DCard>
  );
  return (
    <div className="dpage">
      <div className="dhead">
        <div className="dbc"><button className="dbc-l" onClick={() => setDash(null)}>Dashboards</button><span className="bc-sep">/</span>{drill ? <button className="dbc-l" onClick={() => setDrill(null)}>Underpayments</button> : <span className="b">Underpayments</span>}{drill && <><span className="bc-sep">/</span><span className="b">{drill === "rate" ? "Underpayment rate" : "Underpaid dollars"}</span></>}
          <button className="icon" aria-label="Copy link" onClick={() => { try { navigator.clipboard && navigator.clipboard.writeText(window.location.href); } catch (e) { /* ignore */ } toast("Link copied"); }}><Link2 size={16} /></button></div>
        {!drill && <div className="row gap">
          <button className="pillbtn accent" onClick={() => { try { navigator.clipboard && navigator.clipboard.writeText(window.location.href); } catch (e) { /* ignore */ } toast("Link copied"); }}><Share2 size={14} />Share</button>
          <button className="tgl" aria-label="Export the claims behind this dashboard" onClick={() => { downloadCsv("underpayments_dashboard.csv", ["Claim", "Payer", "Plan", "Date of service", "Remit date", "Status", "Variance"], D.cur.map((d) => [d.id, d.master, d.plan, mdy(d.dos), mdy(d.remitDate), claimStatus(d).label, d.variance])); toast(`Exported ${D.cur.length} claims`); }}><Download size={18} /></button>
        </div>}
      </div>
      <div className="dbar">
        <div className="popwrap" ref={fRef}>
          <button className="pillbtn" aria-haspopup="menu" aria-expanded={fOpen} onClick={() => setFOpen(!fOpen)}><ListFilter size={16} />Filter</button>
          {fOpen && <div className="menu fmenu" role="menu">{fopts.map(([k, l, vals]) => <div key={k}><div className="menu-h">{l}</div>{vals.map((v) => <button key={v} role="menuitem" className="menu-i" onClick={() => addFilter(k, v)}>{v}</button>)}</div>)}</div>}
        </div>
        {filters.map((f) => <span key={f.k + f.v} className="fchip"><span className="fk">{fLabel(f.k)} is</span>{f.v}<button aria-label={"Remove filter " + f.v} onClick={() => setFilters(filters.filter((y) => y !== f))}><X size={12} /></button></span>)}
        <span className="fpill"><Calendar size={14} /><span>Date</span><span className="fis">is</span><PillSelect label="Date range" value={days} onChange={setDays} options={D_RANGES} /></span>
        <span className="fpill"><Calendar size={14} /><span>Date basis</span><span className="fis">is</span><PillSelect label="Date basis" value={basis} onChange={setBasis} options={[["post", "By post date"], ["dos", "By date of service"]]} /></span>
        <span className="grow" />
        <span className="drefresh"><RefreshCw size={14} />Data last refreshed: less than 30 mins ago</span>
      </div>

      {drill && <UnderDrill which={drill} card={drill === "rate" ? rateCard(false) : dollarsCard(false)} D={D} terms={terms} termTone={termTone} sub={sub} filters={filters} onOpenClaims={onOpenClaims} onOpenClaim={onOpenClaim} />}
      {!drill && (
        <>
      <div className="dgrid">
        {rateCard(true)}

        {dollarsCard(true)}
        <DCard id="win" title="Win rate" info="Appeals the payer decided in this period, and the share that were won." subtitle={sub} right={<GoalPop value={goals.win} unit="%" onSave={(v) => setGoals({ ...goals, win: v })} />}>
          <div className="dc-top">
            <div><div className="dc-big">{W.cur == null ? "n/a" : W.cur.toFixed(0) + "%"}</div><Chg c={winChg} />{goals.win != null && W.cur != null && <div className="dc-goal">Goal {goals.win}%: {W.cur >= goals.win ? "on track" : (goals.win - W.cur).toFixed(0) + " points below"}</div>}</div>
            <div className="dc-pills"><PillSelect label="Group by" value={g} onChange={setGran} options={granOk.map((x) => [x, x === "week" ? "Weekly" : "Monthly"])} /></div>
          </div>
          <div className="dstats wr"><div><b>{W.decided}</b><span>appeals decided</span></div><div><b>{fmt(W.recovered, 0)}</b><span>recovered</span></div><div><b>{W.avgDays == null ? "n/a" : W.avgDays + " days"}</b><span>to a decision</span></div></div>
          <div className="dc-ct">Win rate trend</div>
          <DLegend items={[...(D.hasPrev ? [[D_GREY, prevLabel[0].toUpperCase() + prevLabel.slice(1)]] : []), [D_TEAL, rangeLabel]]} />
          <div className="dchart">
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={D.series} margin={{ top: 8, right: 8, left: 0, bottom: 0 }} barGap={2} barCategoryGap="24%">
                <CartesianGrid vertical={false} stroke="rgba(0,0,0,.08)" />
                <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "#737373" }} />
                <YAxis domain={[0, 100]} tickLine={false} axisLine={false} width={40} tick={{ fontSize: 12, fill: "#737373" }} tickFormatter={(v) => v + "%"} />
                <Tooltip cursor={{ fill: "#f5f5f5" }} content={<ChartTip f={(v) => v.toFixed(0) + "%"} names={{ winPrev: prevLabel[0].toUpperCase() + prevLabel.slice(1), winCur: rangeLabel }} />} />
                {goals.win != null && <ReferenceLine y={goals.win} stroke="#1f1f1f" strokeDasharray="4 4" />}
                {D.hasPrev && <Bar dataKey="winPrev" fill={D_GREY} radius={[2, 2, 0, 0]} isAnimationActive={false} />}
                <Bar dataKey="winCur" fill={D_TEAL} radius={[2, 2, 0, 0]} isAnimationActive={false} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </DCard>

        <DCard id="pipeline" title="Recovery pipeline" info="What happened to the underpayments found in this period: appealed, recovered, denied, still waiting, or lost because the appeal window closed." subtitle={`Underpayments found ${shortDate(D.pipeStart)} \u2014 ${shortDate(D.end)}`} right={<PillSelect label="Pipeline range" value={pipeDays} onChange={setPipeDays} options={D_RANGES.slice(1)} />}>
          <div className="dc-top"><div><div className="dc-big">{fmt(P.won[1], 0)}</div><div className="dc-chg">recovered{P.winRate != null ? `, ${P.winRate.toFixed(0)}% win rate on decided appeals` : ""}</div></div></div>
          <div className="pipe">
            {[["Underpaid found", P.detected, "#B8CFCF"], ["Appealed", P.appealed, "#9AE0D2"], ["Recovered", P.won, "#58B88F"], ["Waiting on payer", P.pending, "#F2D08A"], ["Denied", P.denied, "#E7A3A3"], ["Open, not appealed", P.open, "#D6D6D6"], ["Lost, window closed", P.lost, "#CFA9A0"]].map(([l, v, c]) => (
              <div key={l} className="prow4"><span className="pl">{l}</span><span className="pbar"><i style={{ width: P.detected[1] ? Math.max(2, (v[1] / P.detected[1]) * 100) + "%" : "0%", background: c }} /></span><span className="pv">{fmt(v[1], 0)}</span><span className="pn muted">{v[0]} claims</span></div>
            ))}
          </div>
        </DCard>

        <DCard id="deadlines" title="Appeal deadlines" info="Underpayments not yet appealed, by when their appeal window closes. Money here is lost if nobody acts." subtitle="All open underpayments, as of today" right={<button className="link" onClick={() => onOpenClaims([{ k: "status", v: "Underpaid" }])}>Open in Claims</button>}>
          <div className="dc-top"><div><div className="dc-big">{fmt(DL.d30[1], 0)}</div><div className="dc-chg">{DL.d30[0]} claims close within 30 days</div></div>
            <div className="dstats"><div><b>{fmt(DL.d60[1], 0)}</b><span>within 60 days</span></div><div><b>{fmt(DL.d90[1], 0)}</b><span>within 90 days</span></div><div className="neg"><b>{fmt(DL.lost[1], 0)}</b><span>already lost</span></div></div></div>
          <div className="dc-ct">Dollars by week the window closes</div>
          <div className="dchart">
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={DL.weeks} margin={{ top: 8, right: 8, left: 0, bottom: 0 }} barCategoryGap="24%">
                <CartesianGrid vertical={false} stroke="rgba(0,0,0,.08)" />
                <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "#737373" }} />
                <YAxis tickLine={false} axisLine={false} width={44} tick={{ fontSize: 12, fill: "#737373" }} tickFormatter={fmtK} />
                <Tooltip cursor={{ fill: "#f5f5f5" }} content={<ChartTip f={(v) => fmt(v)} names={{ dollars: "Closing" }} />} />
                <Bar dataKey="dollars" radius={[2, 2, 0, 0]} isAnimationActive={false}>{DL.weeks.map((w, i) => <Cell key={i} fill={i < 5 ? "#F2B66D" : D_TEAL} />)}</Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="dc-note">Amber bars close within 30 days.</div>
        </DCard>
        <DCard id="by" title="Underpaid dollars by cause" info="Each bar is the shortfall for one group, split by why the payer paid less. Select a bar to open those claims." subtitle={sub}
          right={<div className="seg">{dimOpts.map(([k, l]) => <button key={k} className={dim === k ? "on" : ""} onClick={() => setDim(k)}>{l}</button>)}</div>}>
          <DLegend items={CAUSES.map(([, l, c]) => [c, l])} />
          <div className="dchart">
            <ResponsiveContainer width="100%" height={Math.max(150, rows.length * 44 + 30)}>
              <BarChart data={rows} layout="vertical" margin={{ top: 4, right: 16, left: 8, bottom: 0 }} barCategoryGap="28%">
                <CartesianGrid horizontal={false} stroke="rgba(0,0,0,.08)" />
                <XAxis type="number" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "#737373" }} tickFormatter={fmtK} />
                <YAxis type="category" dataKey="name" width={150} tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "#1f1f1f" }} />
                <Tooltip cursor={{ fill: "#f5f5f5" }} content={<ChartTip f={(v) => fmt(v)} names={{ escalator: "Escalator not applied", pta: "PTA rate reduced", bundling: "Payer edit (CO-97)" }} />} />
                {CAUSES.map(([k, , c]) => <Bar key={k} dataKey={k} stackId="a" fill={c} isAnimationActive={false} cursor="pointer" onClick={(d) => openDim(d.payload ? d.payload.name : d.name)} />)}
              </BarChart>
            </ResponsiveContainer>
          </div>
          {!rows.length && <div className="empty">No underpayments in this period.</div>}
        </DCard>

        <DCard id="peers" wide title="How you compare with similar practices" info="Underpayment rate by payer against outpatient PT groups of similar size. The shaded band is the middle half of the cohort." subtitle={sub + " \u00b7 Illustrative benchmark"}>
          <div className="cohort">
            {D.peers.map((x) => { const mx = Math.max(40, ...D.peers.map((y) => (y.rate || 0) + 5)); return (
              <div key={x.k} className="crow2"><div className="cname">{x.k}</div>
                <div className="ctrack"><div className="cband" style={{ left: (x.b.lo / mx) * 100 + "%", width: ((x.b.hi - x.b.lo) / mx) * 100 + "%" }} /><div className="cmed" style={{ left: (x.b.med / mx) * 100 + "%" }} /><div className={"cyou" + (x.rate > x.b.hi ? " hot" : "")} style={{ left: ((x.rate || 0) / mx) * 100 + "%" }} /></div>
                <div className="cval"><b>{(x.rate || 0).toFixed(1)}%</b><span className="muted"> vs {x.b.med}%</span></div>
                <div className="cflag">{x.rate > x.b.hi ? <Chip tone="rust">{(x.rate / x.b.med).toFixed(1)}x the median</Chip> : x.rate > x.b.med ? <Chip tone="amber">Above median</Chip> : <Chip tone="moss">In line</Chip>}</div></div>
            ); })}
          </div>
        </DCard>
      </div>

        </>
      )}
    </div>
  );
}

/* ============================================================
   Connections and the Axiom answer
   ============================================================ */
function ConnectionsPage({ contracts, claims, createdTerms, ruleOn }) {
  const c = contracts.find((x) => x.id === "cascadia");
  const hmo = c && c.rows.find((r) => r.plan === "Select HMO");
  const authTerm = c && c.terms.find((t) => t.category === "Authorization");
  const stateTerm = c && c.terms.find((t) => t.category === "State");
  const under = claims.filter((x) => x.status === "underpaid" && x.contractId === "cascadia" && !x.appeal);
  const hmoAmt = c && hmo ? calcUnit(hmo, c, TODAY, ruleOn, false).amount : null;
  const st = (t) => (t && createdTerms[t.id] === "draft" ? <Chip tone="grey">Draft rule</Chip> : t && createdTerms[t.id] ? <Chip tone="moss"><Check size={12} />Rule active</Chip> : <Chip tone="grey">Suggested</Chip>);
  if (!c) return <div className="page"><div className="pagehead"><div><div className="crumb">Practice data</div><h1>Destination</h1></div></div><div className="empty pad">Load the Cascadia contract to see it feed the rest of the platform.</div></div>;
  return (
    <div className="page">
      <div className="pagehead"><div><div className="crumb">Practice data</div><h1>Destination</h1></div></div>
      <div className="muted lead">One contract, loaded once. Everything below reads from the same record, so nobody re-keys rates into a second system.</div>
      <div className="hub">
        <div className="hubcore"><FileText size={20} /><div className="b">{c.masterPayer}</div><div className="muted">{c.plans.length} plans, {c.rows.length} rate rows, {c.terms.length} terms</div></div>
        <div className="uses">
          <div className="use"><div className="b">Scheduling</div><div>Booking a Select HMO visit in Hartford shows the expected allowed amount before the patient arrives.</div><div className="stat">{hmoAmt != null ? fmt(hmoAmt) + " per visit" : ""}</div></div>
          <div className="use"><div className="b">Authorization</div><div>{authTerm ? authTerm.summary : "Visit limits and authorization triggers."}</div><div className="stat">{st(authTerm)}</div></div>
          <div className="use"><div className="b">Claim edits for state rules</div><div>{stateTerm ? stateTerm.summary : "State and license rules."}</div><div className="stat">{st(stateTerm)}</div></div>
          <div className="use"><div className="b">AR and appeals</div><div>Expected allowed prioritizes the AR worklist. The appeal deadline comes from the contract.</div><div className="stat">{under.length} open underpayments</div></div>
        </div>
      </div>
      <div className="h3 mt">Do ATI still need Syntellis Axiom and the billing calculators?</div>
      <div className="tblwrap"><table className="tbl answer"><thead><tr><th>Tool</th><th>What it does today</th><th>With the contract repository</th><th>Recommendation</th></tr></thead>
        <tbody>
          <tr><td className="b">Billing calculator</td><td>Clinicians pick CPT codes from treatment minutes.</td><td>Folds into the new EMR charge capture. Expected allowed comes from the repository.</td><td><Chip tone="rust">Retire</Chip></td></tr>
          <tr><td className="b">Excel Contract Grid and manual validation</td><td>Two people validate contracts for the whole company.</td><td>Athelas AI reads the contract, a reviewer approves flagged items, and the QA record is kept.</td><td><Chip tone="rust">Retire</Chip></td></tr>
          <tr><td className="b">Syntellis Axiom, claim level</td><td>Models expected reimbursement from payer contracts. Waystar pushes CPTs to it.</td><td>Expected allowed is calculated per claim line when the claim is created and compared with the 835 when it posts.</td><td><Chip tone="rust">Not needed</Chip></td></tr>
          <tr><td className="b">Syntellis Axiom, planning</td><td>Budgeting and forecasting for finance.</td><td>Receives expected allowed and variance as a feed. Finance keeps its tool.</td><td><Chip tone="teal">Keep, integrate</Chip></td></tr>
        </tbody></table></div>
      <div className="panel">
        <div className="h3">If ATI keep Axiom for planning</div>
        <div className="muted">Proposal for discussion. No contract data is entered twice.</div>
        <div className="flow">
          <div className="fnode"><div className="b">Contract repository</div><div className="muted">Rates, terms, rules</div></div>
          <div className="fedge"><span>nightly, per payer and plan</span><i /></div>
          <div className="fnode"><div className="b">Data warehouse</div><div className="muted">Databricks. Also holds 835 and claims</div></div>
          <div className="fedge"><span>expected allowed and variance</span><i /></div>
          <div className="fnode"><div className="b">Syntellis Axiom</div><div className="muted">Budget and forecast models</div></div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   Shell
   ============================================================ */
const CHAPTERS = [
  { k: "load", label: "Load", line: "One PDF becomes structured rates.", page: "contracts" },
  { k: "understand", label: "Understand", line: "Every expected allowed amount shows its math.", page: "contracts" },
  { k: "catch", label: "Catch", line: "Each 835 is checked against the contract at posting.", page: "claims" },
  { k: "recover", label: "Recover", line: "From variance to appeal in a few clicks.", page: "claims" },
  { k: "learn", label: "Learn", line: "See patterns by payer, site, and against peers.", page: "dashboards" },
  { k: "connect", label: "Connect", line: "Load once. Scheduling, auth, and AR use it too.", page: "connections" },
];
const PD_PAGES = ["contracts", "rvus", "fees", "hierarchy", "documents", "connections"];
function CircleA({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="8" cy="8" r="6.6" /><path d="M5.6 11.2 8 4.8l2.4 6.4M6.5 9h3" />
    </svg>
  );
}
const NAV = [
  { id: "ehr", g: "EHR", icon: ShieldPlus, items: ["Calendar", "Patients", "Inbox", "Preferences", "Interventions", "Pharmacy Requests", "Orders"].map((l) => ({ l })) },
  { id: "insights", g: "Insights", icon: Lightbulb, items: [{ l: "Overview" }, { l: "Dashboards", k: "dashboards", keys: ["dashboards"], dot: "peach" }, { l: "Performance Analysis" }, { l: "Revenue Analysis" }, { l: "Denials Analysis" }, { l: "A/R Report", dot: "blue" }, { l: "EHR Reports" }, { l: "My Reports" }, { l: "AI Report Builder", dot: "peach" }] },
  { id: "daily", g: "Daily Operations", icon: Calendar, items: [{ l: "Onboarding" }, { l: "Appointments (New)", dot: "peach" }, { l: "Prior Authorizations" }, { l: "Call Center" }, { l: "Agents Center" }, { l: "Claims", k: "claims", keys: ["claims"], dot: "peach" }, { l: "Claim Details" }, { l: "Encounter Details" }, { l: "Remittances", dot: "peach" }, { l: "Patient Responsibility" }] },
  { id: "utilities", g: "Utilities", icon: Wrench, items: ["Posting Tool", "EOB Creation", "Remittances (Old)"].map((l) => ({ l })) },
  { id: "automation", g: "Automation", icon: CircleA, items: [{ l: "Automations", dot: "blue", k: "automations", keys: ["automations"] }, { l: "Billing Rules" }, { l: "Patient Statements" }, { l: "Insurance Intake" }, { l: "Patient Workflows" }, { l: "Outreach Flows" }, { l: "Text Blasts" }, { l: "Charge Master" }] },
  { id: "admin", g: "Admin Panel", icon: BookOpen, items: [{ l: "Audit Dashboard", dot: "peach" }, { l: "Audit Questions", dot: "peach" }, { l: "Chatbot Monitoring", dot: "peach" }, { l: "Practice Data", k: "contracts", keys: PD_PAGES }] },
];
/* ---------- App shell, from the Air reference shell (Claims_Shell_FleetHome3): Air logo from Design System 3.0
   node 109:10852, Home / Tasks / Inbox on top, and an icon rail when the navigation is collapsed ---------- */
function AirLogo() {
  /* Exact vector from Design System 3.0, node 109:10852 (Brand=Air, Mono=Yes). Fill follows text color token. */
  return (
    <div className="logo" role="img" aria-label="Air">
      <svg width="66" height="40" viewBox="0 0 66 40" fill="currentColor" aria-hidden="true">
        <path fillRule="evenodd" clipRule="evenodd" d="M16.8243 14.7113C16.8243 16.2469 18.0572 17.4918 19.5781 17.4918H24.1036C25.4444 17.4918 26.5314 18.5894 26.5314 19.9433C26.5314 21.2972 25.4444 22.3947 24.1036 22.3947H22.8431C16.0856 22.3947 10.6077 16.8634 10.6077 10.0401C10.6077 8.3611 11.9556 7 13.6184 7L13.716 7C15.4327 7 16.8243 8.40521 16.8243 10.1386V14.7113Z" />
        <path fillRule="evenodd" clipRule="evenodd" d="M11.1671 25.2887C11.1671 23.7531 9.93423 22.5082 8.41337 22.5082H3.8878C2.54696 22.5082 1.46 21.4106 1.46 20.0567C1.46 18.7028 2.54696 17.6053 3.8878 17.6053H5.14836C11.9058 17.6053 17.3837 23.1366 17.3837 29.9599C17.3837 31.6389 16.0358 33 14.373 33H14.2754C12.5587 33 11.1671 31.5948 11.1671 29.8614V25.2887Z" />
        <path d="M31.4064 27.8748L38.5872 12.2572H42.4538L49.6566 27.8748H45.9006L44.3761 24.3497H36.444L34.9195 27.8748H31.4064ZM37.6813 21.5162L37.5046 21.9401H43.3155L43.1387 21.5162L40.4211 15.1129L37.6813 21.5162Z" />
        <path d="M51.1678 14.6444V12.1679H54.3714V14.6444H51.1678ZM51.1678 27.8748V15.693H54.3714V27.8748H51.1678Z" />
        <path d="M56.6255 27.8748V15.693H59.8295V17.9241C60.7572 16.34 62.2155 15.4476 64.1822 15.4476C64.3145 15.4476 64.3809 15.4476 64.4914 15.4699V18.2811C64.1599 18.2365 63.8284 18.2142 63.4969 18.2142C61.9504 18.2142 60.5144 18.8389 59.8295 20.0214V27.8748H56.6255Z" />
      </svg>
    </div>
  );
}
function AirLogoMark() {
  return (
    <svg width="28" height="28" viewBox="0 5 30 30" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" clipRule="evenodd" d="M16.8243 14.7113C16.8243 16.2469 18.0572 17.4918 19.5781 17.4918H24.1036C25.4444 17.4918 26.5314 18.5894 26.5314 19.9433C26.5314 21.2972 25.4444 22.3947 24.1036 22.3947H22.8431C16.0856 22.3947 10.6077 16.8634 10.6077 10.0401C10.6077 8.3611 11.9556 7 13.6184 7L13.716 7C15.4327 7 16.8243 8.40521 16.8243 10.1386V14.7113Z" />
      <path fillRule="evenodd" clipRule="evenodd" d="M11.1671 25.2887C11.1671 23.7531 9.93423 22.5082 8.41337 22.5082H3.8878C2.54696 22.5082 1.46 21.4106 1.46 20.0567C1.46 18.7028 2.54696 17.6053 3.8878 17.6053H5.14836C11.9058 17.6053 17.3837 23.1366 17.3837 29.9599C17.3837 31.6389 16.0358 33 14.373 33H14.2754C12.5587 33 11.1671 31.5948 11.1671 29.8614V25.2887Z" />
    </svg>
  );
}
function PanelFilled() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <rect x="1.5" y="2" width="13" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M2 2h4.500v12H2z" fill="currentColor" />
    </svg>
  );
}
function ScribeGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="6" cy="5" r="2.6" fill="currentColor" />
      <path d="M1.5 13c0-2.6 2-4.2 4.5-4.2S10.5 10.4 10.5 13z" fill="currentColor" />
      <path d="M11.5 4.2c1 .8 1 2.8 0 3.6M13.2 2.8c2 1.6 2 5 0 6.4" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}
const RAIL_ICONS = {
  Calendar: CalendarDays, Patients: Users, Inbox: Inbox, Preferences: SlidersHorizontal, Interventions: Activity, "Pharmacy Requests": Pill, Orders: ClipboardList,
  Overview: Home, Dashboards: LayoutDashboard, "Performance Analysis": TrendingUp, "Revenue Analysis": Landmark, "Denials Analysis": BarChart3,
  "A/R Report": FileBarChart, "EHR Reports": FileSpreadsheet, "My Reports": FileText, "AI Report Builder": Sparkles,
  Onboarding: CalendarCheck, "Appointments (New)": CalendarPlus, "Prior Authorizations": ShieldCheck, "Call Center": Headphones,
  "Agents Center": Bot, Claims: Receipt, "Claim Details": FileSearch, "Encounter Details": ClipboardCheck, Remittances: Banknote, "Patient Responsibility": UserRound,
  Automations: Zap, "Billing Rules": Scale, "Patient Statements": FileText, "Insurance Intake": ClipboardList, "Patient Workflows": Workflow, "Outreach Flows": Send, "Text Blasts": MessageSquare, "Charge Master": ListOrdered,
  "Audit Dashboard": Gauge, "Audit Questions": HelpCircle, "Chatbot Monitoring": MessagesSquare,
  "Posting Tool": ScrollText, "EOB Creation": FileText, "Remittances (Old)": History, "Practice Data": Database,
};
const NAV_TOP = [{ l: "Home", icon: Home }, { l: "Tasks", icon: CircleCheck, badge: 13 }, { l: "Inbox", icon: Inbox }];
function IconRail({ page, onGo, onInert, onExpand }) {
  const [tip, setTip] = useState(null);
  const show = (e) => { const el = e.currentTarget, r = el.getBoundingClientRect(); setTip({ text: el.getAttribute("data-tip"), top: r.top + r.height / 2 }); };
  const hide = () => setTip(null);
  const tp = { onMouseEnter: show, onMouseLeave: hide, onFocus: show, onBlur: hide };
  const btn = (it, key) => {
    const I = it.icon || RAIL_ICONS[it.l] || FileText, on = !!it.k && it.keys.includes(page);
    return (
      <li key={key}><button className={"rail-i" + (on ? " on" : "")} aria-current={on ? "page" : undefined} aria-label={it.l + (it.badge ? ", " + it.badge + " open" : "")} data-tip={it.l} {...tp} onClick={() => { hide(); it.k ? onGo(it.k) : onInert(); }}>
        <I size={18} aria-hidden="true" />{it.dot && <i className={"rail-dot " + it.dot} aria-hidden="true" />}{it.badge && <span className="rail-badge" aria-hidden="true">{it.badge}</span>}
      </button></li>
    );
  };
  return (
    <nav className="rail" aria-label="Main">
      <button className="rail-logo" aria-label="Show the full navigation" data-tip="Show navigation" {...tp} onClick={() => { hide(); onExpand(); }}><AirLogoMark /></button>
      <div className="rail-scroll">
        <ul>{NAV_TOP.map((it) => btn(it, "top" + it.l))}</ul>
        {NAV.map((g) => { const G = g.icon; return (
          <div key={g.id} className="rail-g" role="group" aria-label={g.g}>
            <span className="rail-div" aria-hidden="true" />
            <span className="rail-gh" data-tip={g.g} onMouseEnter={show} onMouseLeave={hide} aria-hidden="true"><G size={18} /></span>
            <ul>{g.items.map((it) => btn(it, g.id + it.l))}</ul>
          </div>
        ); })}
      </div>
      <div className="rail-foot"><span className="avatar">LR</span></div>
      {tip && <span className="rail-tip" role="tooltip" style={{ top: tip.top }}>{tip.text}</span>}
    </nav>
  );
}

const NAV_OPEN = { ehr: false, insights: false, daily: false, utilities: false, automation: true, admin: true };
const CM_ITEMS = [["contracts", "Contracts"], ["rvus", "RVUs"], ["fees", "Fee schedules"], ["hierarchy", "Payer Hierarchy"], ["documents", "Documents"], ["connections", "Destination"]];
const PD_SECTIONS = [
  { h: "Billing", cm: true, items: ["Line Item Options", "Write-Off Reasons", "Skip Collection Reasons", "Adjustment Types", "Provider Credentialing", "Payers", "Service Charges", "Bank Accounts"] },
  { h: "Practice", items: ["Providers", "Treatments"] },
  { h: "Security", items: ["IP Allow List", "Kiosk Devices"] },
  { h: "Other", items: ["CPT Matrix"] },
];
function PracticeNav({ page, onGo, onInert }) {
  const [open, setOpen] = useState(true);
  return (
    <aside className="subnav2" aria-label="Practice data">
      {PD_SECTIONS.map((sec, si) => (
        <div key={sec.h} className="sn-sec">
          {si > 0 && <span className="sn-div" aria-hidden="true" />}
          <div className="sn-h">{sec.h}</div>
          {sec.cm && (
            <div className="sn-group">
              <button className="sn-item sn-gh2" aria-expanded={open} onClick={() => setOpen(!open)}><span className="grow">Contract Management</span><ChevronDown size={16} className={open ? "flip" : ""} /></button>
              {open && (
                <div className="sn-body"><span className="sline" />
                  <div className="sn-list">{CM_ITEMS.filter(([k]) => k === "contracts" || k === "rvus").map(([k, l]) => <button key={k} className={"sn-item" + (page === k ? " on" : "")} aria-current={page === k ? "page" : undefined} onClick={() => onGo(k)}>{l}</button>)}</div>
                </div>
              )}
            </div>
          )}
          {sec.items.map((l) => <button key={l} className="sn-item" onClick={onInert}>{l}</button>)}
        </div>
      ))}
    </aside>
  );
}
const CRUMBS = { automations: ["Automations"], rvus: ["Practice Data", "RVUs"], claims: ["Claims"], dashboards: ["Dashboards"], contracts: ["Practice Data", "Contracts"], fees: ["Practice Data", "Fee schedules"], hierarchy: ["Practice Data", "Payer Hierarchy"], documents: ["Practice Data", "Documents"], connections: ["Practice Data", "Destination"] };

function AssistantPanel({ context, prompts = [], onClose }) {
  const [msgs, setMsgs] = useState([]);
  const [q, setQ] = useState("");
  const [busy, setBusy] = useState(false);
  const end = useRef(null);
  useEffect(() => { if (end.current && end.current.scrollIntoView) end.current.scrollIntoView({ block: "end" }); }, [msgs, busy]);
  const h = new Date().getHours();
  const hello = h < 12 ? "Good Morning" : h < 18 ? "Good Afternoon" : "Good Evening";
  async function ask(text, act) {
    const question = (text || "").trim();
    if (!question || busy) return;
    if (act) act();
    setMsgs((m) => [...m, { r: "u", t: question }]); setQ(""); setBusy(true);
    let answer;
    try {
      answer = await callAI("You are Athelas AI, the assistant inside Air, a healthcare revenue cycle platform. Answer in under 80 words, plain text, no markdown. Use only the context provided. If the answer is not in the context, say so.", `Context:\n${context}\n\nQuestion: ${question}`);
    } catch (e) { answer = "I could not reach the assistant just now. Try again in a moment."; }
    setMsgs((m) => [...m, { r: "a", t: answer.trim() }]); setBusy(false);
  }
  return (
    <aside className="aipanel" aria-label="Athelas AI">
      <div className="aiscroll">
        {msgs.length === 0 ? (
          <div className="aihello">
            <svg width="96" height="96" viewBox="0 0 96 96" aria-hidden="true"><g fill="#1132ee" fillOpacity=".5"><ellipse cx="48" cy="26" rx="14" ry="22" /><ellipse cx="48" cy="70" rx="14" ry="22" /><ellipse cx="26" cy="48" rx="22" ry="14" /><ellipse cx="70" cy="48" rx="22" ry="14" /></g><circle cx="48" cy="48" r="6" fill="#1132ee" /></svg>
            <div className="aigreet">{hello}</div>
            <div>How can I help you today?</div>
            <div className="aiprompts">{prompts.map((p) => <button key={p.q} className="link" onClick={() => ask(p.q, p.act)}>{p.q}</button>)}</div>
          </div>
        ) : (
          <div className="aichat">
            {msgs.map((m, i) => <div key={i} className={"aimsg " + m.r}>{m.r === "a" && <Sparkles size={14} />}<span>{m.t}</span></div>)}
            {busy && <div className="aimsg a"><Loader2 size={14} className="spin" /><span className="muted">Thinking</span></div>}
            <div ref={end} />
          </div>
        )}
      </div>
      {msgs.length === 0 && <button className="link aiteach" onClick={() => ask("Teach me about this page")}>Teach me about this page</button>}
      {msgs.length > 0 && <div className="aichips">{prompts.slice(0, 3).map((p) => <button key={p.q} className="aichip" onClick={() => ask(p.q, p.act)}>{p.q}</button>)}</div>}
      <div className="aibox">
        <input placeholder="Ask anything..." value={q} aria-label="Ask Athelas AI" onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === "Enter" && ask(q)} />
        <div className="row between">
          <button className="icon" aria-label="Attach a file"><Upload size={16} /></button>
          <div className="row gap"><button className="icon" aria-label="Dictate"><Mic size={16} /></button><button className="send" aria-label="Send" disabled={!q.trim() || busy} onClick={() => ask(q)}><ArrowUp size={16} /></button></div>
        </div>
      </div>
    </aside>
  );
}

/* ---------- Pricing claims with provisions (one engine for the dry run and the claims on the scenario contracts) ----------
   Active, published provisions run in priority order; a provision only runs when the date of service is inside its dates. */
/* ---------- Allocation method (documented, one practice-wide setting) ----------
   Visit totals decide underpayments. Line amounts are allocated for CPT-level reporting only. */
const ALLOC = { basis: "rvu", subs: new Set() };
const setAllocBasis = (b) => { ALLOC.basis = b; ALLOC.subs.forEach((f) => f(b)); };
function useAlloc() { const [b, setB] = useState(ALLOC.basis); useEffect(() => { ALLOC.subs.add(setB); return () => { ALLOC.subs.delete(setB); }; }, []); return b; }
const ALLOC_BASES = [["rvu", "Total RVUs × units"], ["charges", "Gross charges"], ["contract", "Contracted rates × units"]];
const ALLOC_TABLE = [["Flat per visit", "Visit amount spread by the setting below (default Total RVUs × units)"], ["Lesser of visit or FFS", "Contracted FFS rates × units"], ["FFS with MPPR", "PE RVU ranking and PE reduction"], ["Per visit with carve-outs", "Carve-outs at their contracted amounts; the bundled visit amount spread by the setting below"], ["Four-unit maximum", "Highest contracted unit rates"], ["MPPR with four-unit maximum", "Contractual cap first, then MPPR, per contract"], ["$0 contracted lines (for example bundled codes)", "Receive no allocation"]];
const totRvuOf = (cpt) => { const r = RVUS.find((x) => x.cpt === cpt); return r ? (r.work || 0) + (r.pe || 0) + (r.mp || 0) : 0; };
/* spread a visit-level amount over the lines: carve-outs keep their amounts; a flat/bundled amount follows the setting; a "lesser of" cap follows contracted FFS */
function spreadVisit(d, steps, final, contractLines, flatSrc) {
  const carve = d.lines.map(() => 0);
  steps.forEach((s2) => { if (!s2.met) return; const k = s2.r.calc.kind, v = Number(s2.r.calc.value) || 0;
    if (k === "carve") { const codes = ((s2.r.conds.find((x) => x.field === "CPT code") || {}).value || "97750").split(/,\s*/); d.lines.forEach((l, li) => { if (codes.includes(l.cpt)) carve[li] += v * l.units; }); }
    if (k === "carve2") d.lines.forEach((l, li) => { if (l.cpt === "97545") carve[li] += 250 * l.units; if (l.cpt === "97546") carve[li] += 100 * l.units; }); });
  const rest = r2(final - carve.reduce((a, b) => a + b, 0));
  const anyRate = d.lines.some((l, li) => !carve[li] && (contractLines[li] || 0) > 0);
  const w = d.lines.map((l, li) => { if (carve[li]) return 0; const cw = contractLines[li] || 0;
    if (anyRate && cw === 0) return 0; /* $0 contracted lines (e.g. bundled codes) receive no allocation */
    if (!flatSrc || ALLOC.basis === "contract") return cw || l.billed || 0;
    if (ALLOC.basis === "charges") return l.billed || 0;
    return totRvuOf(l.cpt) * l.units || cw || 0; });
  const spread = w.some((x) => x > 0) ? allocate(Math.max(0, rest), w) : d.lines.map(() => 0);
  return d.lines.map((_, li) => r2(carve[li] + spread[li]));
}
function AllocInfo({ gear }) {
  const basis = useAlloc(); const ref = useRef(null); const [pos, setPos] = useState(null);
  useEffect(() => { if (!pos) return undefined; const close = (e) => { if (!(e.target.closest && (e.target.closest(".alloc-pop") || e.target.closest(".alloc-i")))) setPos(null); }; document.addEventListener("mousedown", close); return () => document.removeEventListener("mousedown", close); }, [pos]);
  const open = (e) => { e.stopPropagation(); if (pos) { setPos(null); return; } const r = ref.current.getBoundingClientRect(); const up = r.bottom + 440 > window.innerHeight; setPos({ left: Math.max(12, Math.min(window.innerWidth - 452, r.left - 12)), ...(up ? { bottom: window.innerHeight - r.top + 6 } : { top: r.bottom + 6 }) }); };
  return (
    <>
      <button ref={ref} type="button" className={"alloc-i" + (gear ? " gear" : "")} aria-label={gear ? "Calculation settings" : "Allocation method"} title={gear ? "Calculation settings" : "Allocation method"} aria-expanded={!!pos} onClick={open}>{gear ? <Settings size={15} /> : <Info size={13} />}</button>
      {pos && <div className="alloc-pop" role="dialog" aria-label="Allocation method" style={pos} onClick={(e) => e.stopPropagation()}>
        <div className="b">Allocation method</div>
        <div className="muted small">Underpayments are checked on the visit total. Line amounts are allocated this way for CPT-level reporting.</div>
        <table className="alloc-t"><thead><tr><th>Reimbursement scenario</th><th>Methodology</th></tr></thead><tbody>{ALLOC_TABLE.map(([a, b]) => <tr key={a}><td>{a}</td><td>{b}</td></tr>)}</tbody></table>
        <label className="dsf"><span className="dsf-l">Spread visit-level amounts by</span><span className="dsf-box"><select value={basis} onChange={(e) => setAllocBasis(e.target.value)}>{ALLOC_BASES.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select><ChevronDown size={16} className="dsf-ic" /></span></label>
        <div className="muted small">Applies to the whole practice. Visit totals do not change.</div>
      </div>}
    </>
  );
}
/* carved-out codes are paid on their own: a claim with only carve-out codes gets no visit rate */
function carveOnly(rules, c, d) {
  const cc = rules.flatMap((r) => (r.calc.kind === "carve2" ? ["97545", "97546"] : r.calc.kind === "carve" ? String((r.conds.find((x) => x.field === "CPT code") || {}).value || "97750").split(/,\s*/) : []));
  const hasVisit = (c.rows || []).some((x) => x.method === "per_visit" && (!x.cpt || x.cpt === "All PT codes" || x.cpt === "n/a")) || rules.some((r) => r.calc.kind === "flat");
  return hasVisit && cc.length > 0 && d.lines.length > 0 && d.lines.every((l) => cc.includes(l.cpt));
}
const NO_VISIT_WHY = "No standard visit codes on this claim, so the visit rate does not apply";
function runChain(rules, c, d) {
  const flatRow = (c.rows || []).find((x) => x.method === "per_visit" && x.plan === d.plan && (!x.cpt || x.cpt === "All PT codes" || x.cpt === "n/a"));
  const units = d.lines.flatMap((l, li) => Array.from({ length: l.units }, () => ({ li, cpt: l.cpt, rate: lineRate(c, d, l.cpt) || 0, billed: l.billed / l.units })));
  const onlyCarve = carveOnly(rules, c, d);
  let st = { units, visit: onlyCarve ? 0 : flatRow ? flatRow.flat : null, extra: 0 };
  const total = (s) => r2((s.visit != null ? s.visit : s.units.reduce((a, u) => a + u.rate, 0)) + s.extra);
  const start = total(st);
  const steps = rules.map((r) => {
    const conds = r.conds.filter((x) => x.field && x.op);
    const met0 = !conds.length || (r.match === "ALL" ? conds.every((x) => condMet(x, d)) : conds.some((x) => condMet(x, d)));
    const inDates = (!r.start || d.dos >= r.start) && (!r.end || d.dos <= r.end);
    if (!met0 || !inDates) return { r, met: false, why: !met0 ? "Conditions not met" : "Not in effect on this date of service" };
    if (onlyCarve && r.calc.kind === "flat") return { r, met: false, why: NO_VISIT_WHY };
    const before = total(st); const out = applyStep(st, r, d); st = out.s;
    return { r, met: true, before, after: total(st), how: out.how };
  });
  const final = total(st);
  /* line amounts: unit-priced visits keep each line's units; visit-level results are spread over the lines by their starting value */
  let lines;
  if (st.visit == null && !st.extra) lines = d.lines.map((_, li) => r2(st.units.filter((u) => u.li === li).reduce((a, u) => a + u.rate, 0)));
  else lines = spreadVisit(d, steps, final, d.lines.map((_, li) => units.filter((u) => u.li === li).reduce((a, u) => a + u.rate, 0)), !!flatRow || steps.some((s2) => s2.met && s2.r.calc.kind === "flat"));
  return { start, final, lines, steps };
}
function provisionRules(c, off) {
  return scenarioTerms([c]).filter(({ t }) => !(off && off[t.id])).map(({ t, i }) => termAsRule(t, c, i)).sort((a, b) => Number(a.priority) - Number(b.priority));
}
function priceWithProvisions(claim, c, off) { return runChain(provisionRules(c, off), c, claim); }
const termInDates = (t, dos) => (!t.start || dos >= t.start) && (!t.end || dos <= t.end);
function priceLegacy(claim, c, ruleOn, off) {
  const ro = { ...(ruleOn || {}) };
  (c.terms || []).forEach((t) => { if (t.ruleKey && ((off && off[t.id]) || !termInDates(t, claim.dos) || t.calcSpec)) ro[c.id + ":" + t.ruleKey] = false; });
  const lines = expectedLines(claim, c, ro);
  const extra = (c.terms || []).map((t, i) => ({ t, i })).filter(({ t }) => t.calcSpec && !(off && off[t.id])).map(({ t, i }) => termAsRule(t, c, i)).sort((a, b) => Number(a.priority) - Number(b.priority));
  if (!extra.length) return { lines, extra };
  const units = claim.lines.flatMap((l, li) => Array.from({ length: l.units }, () => ({ li, cpt: l.cpt, rate: (lines[li] || 0) / l.units, billed: l.billed / l.units })));
  let st = { units, visit: null, extra: 0 };
  const start = r2(lines.reduce((a, x) => a + (x || 0), 0));
  const steps = extra.map((r) => {
    const conds = r.conds.filter((x) => x.field && x.op);
    const met = (!conds.length || (r.match === "ALL" ? conds.every((x) => condMet(x, claim)) : conds.some((x) => condMet(x, claim)))) && termInDates(r, claim.dos);
    if (!met) return { r, met: false, why: "Conditions not met" };
    const before = r2(st.units.reduce((a, u) => a + u.rate, 0) + st.extra); const out = applyStep(st, r, claim); st = out.s;
    return { r, met: true, before, after: r2((st.visit != null ? st.visit : st.units.reduce((a, u) => a + u.rate, 0)) + st.extra), how: out.how };
  });
  const out = claim.lines.map((_, li) => r2(st.units.filter((u) => u.li === li).reduce((a, u) => a + u.rate, 0)));
  const final = r2(out.reduce((a, x) => a + x, 0));
  return { lines: out, extra, trace: { start, final, lines: out, steps } };
}

/* ---------- Claims for the six scenario contracts. About 40 each, with the payer mistake from each scenario on some. ---------- */
const SCEN_PLAN = { granite: "granitePpo", bayview: "bayviewHmo", pioneer: "pioneerAdv", lakeshore: "lakeshoreWc", meridian: "meridianPpo", coastal: "coastalPpo" };
const SCEN_PATTERN = {
  flatshort: { prob: 0.9, short: "Paid below the flat visit rate", carc: "CO-45", reason: (d, c) => `${c.number} pays a flat ${fmt(110)} per visit. The payer paid ${fmt(d.paid)}.` },
  capold: { prob: 0.85, short: "Old visit cap applied", carc: "CO-45", reason: () => "The contract caps a visit at the lesser of the fee schedule or $120. The payer applied a $100 cap." },
  mpprprimary: { prob: 0.7, short: "MPPR cut the primary unit", carc: "CO-59", reason: () => "MPPR pays the unit with the highest practice-expense RVU in full. The payer reduced that unit too." },
  workhard: { prob: 0.8, short: "Work hardening hour missing", carc: "CO-151", reason: () => "Work hardening pays $100 for each additional hour (97546). The payer paid one hour fewer than billed." },
  unitcut: { prob: 0.75, short: "Paid 3 units, not 4", carc: "CO-119", reason: () => "The contract pays the 4 highest-paying units per visit. The payer paid only 3." },
  mpprorder: { prob: 0.65, short: "MPPR applied before the unit limit", carc: "CO-59", reason: () => "The contract applies the 4-unit limit first, then MPPR. The payer applied MPPR first, which pays less." },
};
const SCEN_BAD = { granite: "flatshort", bayview: "capold", pioneer: "mpprprimary", lakeshore: "workhard", meridian: "unitcut", coastal: "mpprorder" };
function makeScenarioClaims() {
  const out = []; let n = 0;
  MORE_CONTRACTS.filter((c) => SCENARIO_OF[c.id]).forEach((c) => {
    const rnd = rng32(9100 + SCENARIO_OF[c.id] * 131);
    const p = c.plans[0], states = String(p.states || "CT").split(/,\s*/);
    const facs = FACILITIES.filter((f) => states.includes(f.state));
    for (let k = 0; k < 40; k++) {
      const bad = k % 5 === 2; /* 8 of 40 carry the scenario's payer mistake */
      const pick = (a) => a[Math.floor(rnd() * a.length)];
      let spec = [["97110", 1 + Math.floor(rnd() * 2)], ["97140", 1]];
      if (rnd() < 0.6) spec.push(["97112", 1]);
      if (rnd() < 0.6) spec.push(["97530", 1 + Math.floor(rnd() * 2)]);
      if (c.id === "bayview" && rnd() < 0.4) spec.push(["97010", 1]);
      if (["pioneer", "meridian", "coastal"].includes(c.id)) { if (rnd() < 0.5) spec.push(["97010", 1]); if (bad || rnd() < 0.5) spec = [["97110", 2], ["97530", 2], ["97140", 1], ...(c.id === "coastal" ? [["97112", 1]] : []), ["97010", 1]]; }
      if (c.id === "lakeshore") { if (bad || rnd() < 0.3) spec.push(["97545", 1], ["97546", 2 + Math.floor(rnd() * 2)]); else if (rnd() < 0.3) spec.push(["97750", 1]); }
      const from = c.effectiveStart > "2025-11-10" ? c.effectiveStart : "2025-11-10"; const span = daysBetween(from, "2026-10-25");
      const dos = addDays(from, Math.floor(rnd() * span)), gap = 21 + Math.floor(rnd() * 10); /* spread over the year, never before the contract starts */
      const claim = {
        id: "CLM-26-" + (51000 + n * 7), patient: String.fromCharCode(65 + Math.floor(rnd() * 26)) + "." + String.fromCharCode(65 + Math.floor(rnd() * 26)) + ".",
        pid: "PT-" + (52000 + Math.floor(rnd() * 9999)), dos, facility: pick(facs).name, state: states[0], planKey: SCEN_PLAN[c.id], plan: p.plan, master: c.masterPayer, contractId: c.id, group: p.payerGroup,
        apptType: "Follow-up", cq: false, remitDate: addDays(dos, gap), remitId: "835-" + (910000 + n * 13),
        lines: spec.map(([cpt, units]) => ({ cpt, units, cq: false, billed: r2((CHARGE_MASTER[cpt] || 60) * units) })),
      };
      const truth = priceWithProvisions(claim, c, null);
      let paidTotal = truth.final, pattern = null, paidLines = truth.lines.slice();
      if (bad) {
        /* the payer's mistake is worked out before sequestration; sequestration then applies to what the payer allowed */
        const allRules = provisionRules(c, null), seq = allRules.find((r) => r.calc.kind === "seq");
        const base = seq ? runChain(allRules.filter((r) => r !== seq), c, claim) : truth;
        pattern = SEN_OK(c, claim, base, seq ? allRules.filter((r) => r !== seq) : allRules);
        if (pattern) {
          const f = seq ? 1 - 0.8 * (Number(seq.calc.value) || 2) / 100 : 1;
          let pl = pattern.lines ? pattern.lines.slice() : null;
          if (!pl) { pl = base.lines.slice(); const sh = r2(base.final - pattern.paid); if (sh > 0.005) { const li = pattern.line ? claim.lines.findIndex((l) => l.cpt === pattern.line) : -1; if (li >= 0) pl[li] = r2(pl[li] - sh); else { const cut = allocate(sh, base.lines.map((x) => x || 0)); pl = pl.map((x, i) => r2(x - cut[i])); } } }
          paidLines = pl.map((x) => r2(x * f)); paidTotal = r2(paidLines.reduce((a, x) => a + x, 0));
          pattern = { ...pattern, line: null };
        }
      }
      const short = 0;
      if (short > 0.005) {
        const li = pattern && pattern.line ? claim.lines.findIndex((l) => l.cpt === pattern.line) : -1;
        if (li >= 0) paidLines[li] = r2(paidLines[li] - short);
        else { const cut = allocate(short, truth.lines.map((x) => x || 0)); paidLines = paidLines.map((x, i) => r2(x - cut[i])); }
      }
      claim.lines.forEach((l, i) => { l.paid = paidLines[i]; });
      claim.pattern = pattern ? pattern.key : null;
      claim.billed = r2(claim.lines.reduce((s, l) => s + l.billed, 0));
      claim.paid = r2(claim.lines.reduce((s, l) => s + l.paid, 0));
      claim.name = pick(FIRST) + " " + pick(LAST); claim.provider = pick(PROVIDERS); claim.assignee = null;
      out.push(claim); n++;
    }
  });
  /* patient responsibility example: the 835 pays $0 and the allowed amount goes to the deductible (PR-1); not an underpayment */
  { const c = MORE_CONTRACTS.find((x) => x.id === "granite"); if (c) { const p = c.plans[0], facs = FACILITIES.filter((f) => String(p.states || "CT").split(/,\s*/).includes(f.state));
    const claim = { id: "CLM-26-" + (51000 + n * 7), patient: "R.D.", pid: "PT-53190", dos: "2026-10-20", facility: (facs[0] || FACILITIES[0]).name, state: "CT", planKey: SCEN_PLAN.granite, plan: p.plan, master: c.masterPayer, contractId: c.id, group: p.payerGroup, apptType: "Follow-up", cq: false, remitDate: "2026-11-10", remitId: "835-919901", lines: [["97110", 2], ["97140", 1], ["97112", 1]].map(([cpt, units]) => ({ cpt, units, cq: false, billed: r2((CHARGE_MASTER[cpt] || 60) * units) })) };
    const truth = priceWithProvisions(claim, c, null);
    claim.lines.forEach((l, i) => { l.paid = 0; l.pr = truth.lines[i] || 0; });
    claim.pattern = null; claim.billed = r2(claim.lines.reduce((s2, l) => s2 + l.billed, 0)); claim.paid = 0; claim.pr = truth.final; claim.prReason = "PR-1 Deductible";
    claim.name = "Rosa Delgado"; claim.provider = PROVIDERS[0]; claim.assignee = null; out.push(claim); n++; } }
  return out;
}
/* the underpaid amount for a scenario's payer mistake, worked from the same engine */
function SEN_OK(c, claim, truth, rulesIn) {
  const key = SCEN_BAD[c.id], rules = rulesIn || provisionRules(c, null);
  if (key === "flatshort") return { key, paid: truth.final - 10 };
  if (key === "capold") { const ffs = truth.start; return truth.final > 100 && ffs > 100 ? { key, paid: 100 } : null; }
  if (key === "mpprprimary") { const pe = (cpt) => RVUS.find((x) => x.cpt === cpt) || { pe: 0, share: 0 }; const top = claim.lines.map((l) => l.cpt).sort((a, b) => pe(b).pe - pe(a).pe)[0]; const rate = lineRate(c, claim, top) || 0; return { key, paid: truth.final - r2(0.5 * pe(top).share * rate), line: top }; }
  if (key === "workhard") { const l = claim.lines.find((x) => x.cpt === "97546"); return l && l.units >= 2 ? { key, paid: truth.final - 100, line: "97546" } : null; }
  if (key === "unitcut") { const kept = claim.lines.flatMap((l) => Array.from({ length: l.units }, () => ({ cpt: l.cpt, r: lineRate(c, claim, l.cpt) || 0 }))).sort((a, b) => b.r - a.r); return kept.length >= 4 ? { key, paid: truth.final - kept[3].r, line: kept[3].cpt } : null; }
  if (key === "mpprorder") { const rev = [...rules].sort((a, b) => (a.calc.kind === "mppr" ? -1 : 1) - (b.calc.kind === "mppr" ? -1 : 1)); const altR = runChain(rev, c, claim), alt = altR.final; return alt < truth.final - 0.005 ? { key, paid: alt, lines: altR.lines } : null; }
  return null;
}
const SCENARIO_CLAIMS = makeScenarioClaims();
CLAIMS.push(...SCENARIO_CLAIMS);
Object.assign(PATTERN, SCEN_PATTERN);
Object.entries(SCEN_PLAN).forEach(([cid, key]) => { const c = MORE_CONTRACTS.find((x) => x.id === cid); if (c) PLAN_META[key] = { plan: c.plans[0].plan, master: c.masterPayer, contractId: cid, group: c.plans[0].payerGroup, w: 0 }; });

export default function App() {
  const allocBasis = useAlloc();
  const [page, setPage] = useState("contracts");
  const [chapter, setChapter] = useState("load");
  const [rawContracts, setContracts] = useState(DEFAULT_CONTRACTS);
  const [schedules, setSchedules] = useState([]);
  const [feeFlow, setFeeFlow] = useState(false);
  const contracts = useMemo(() => resolveContracts(rawContracts, schedules), [rawContracts, schedules]);
  const [ruleOn, setRuleOn] = useState({ "summit:pta": true, "keystone:pta": true });
  const [createdTerms, setCreatedTerms] = useState({});
  const [appeals, setAppeals] = useState(SEED_APPEALS);
  const [upload, setUpload] = useState(false);
  const [addModal, setAddModal] = useState(false);
  const [uploadStart, setUploadStart] = useState(null);
  const [uploadReady, setUploadReady] = useState(false);
  const [auView, setAuView] = useState(null);
  const [ruleDrafts, setRuleDrafts] = useState([]);
  const [pendingReview, setPendingReview] = useState([]);
  const [auDetail, setAuDetail] = useState(null), [auRows, setAuRows] = useState([]), [seed, setSeed] = useState(null), [provStatus, setProvStatus] = useState({}), [provNotes, setProvNotes] = useState({});
  const [rvu, setRvu] = useState({ year: RVU_YEAR, rows: [...RVUS.map((r) => ({ ...r, payer: MED_PAYER, cf: RVU_CF })), ...NON_MED_RVUS], source: "CMS PPRRVU25_JAN.csv" });
  const [upProg, setUpProg] = useState([]);
  const [upSettled, setUpSettled] = useState(false);
  const [drawerRow, setDrawerRow] = useState(null);
  const [doc, setDoc] = useState(null);
  const [view, setView] = useState("workable");
  const [assign, setAssign] = useState({});
  const [customViews, setCustomViews] = useState(DEFAULT_VIEWS);
  const [goals, setGoals] = useState({ rate: null, dollars: null, win: null });
  const [dash, setDash] = useState("underpayments");
  const [claimsPreset, setClaimsPreset] = useState(null);
  const [openClaim, setOpenClaim] = useState(null);
  const [appealIds, setAppealIds] = useState(null);
  const [sel, setSel] = useState([]);
  const [msg, setMsg] = useState("");
  const [pending, setPending] = useState(null);
  const [presenter, setPresenter] = useState(false);
  useEffect(() => { const h = (e) => { if (e.altKey && (e.code === "KeyP" || e.key === "p")) { e.preventDefault(); setPresenter((v) => !v); } }; window.addEventListener("keydown", h); return () => window.removeEventListener("keydown", h); }, []);
  const [aiOpen, setAiOpen] = useState(false);
  const [navOff, setNavOff] = useState(false);
  const [navOpen, setNavOpen] = useState(NAV_OPEN);
  const [aiHook, setAiHook] = useState(null);
  const [ruleLog, setRuleLog] = useState([{ d: "Mar 12, 2026", t: "Apply PTA (CQ) services at the contract percentage: on" }]);

  useEffect(() => { if (!upload && !appealIds && !feeFlow) setAiHook(null); }, [upload, appealIds, feeFlow]);
  const loaded = contracts.some((c) => c.id === "cascadia");
  const provOff = useMemo(() => { const off = {}; provRows(contracts, ruleOn).forEach((r) => { if (provStatus[r.id] === "Inactive") off[r.tid] = true; }); return off; }, [contracts, provStatus, ruleOn]);
  const claims = useMemo(() => CLAIMS.map((c) => { const d = derive(c, contracts, ruleOn, appeals, provOff); if (assign[c.id] !== undefined) d.assignee = assign[c.id]; return d; }), [contracts, ruleOn, appeals, assign, provOff, allocBasis]);
  /* claims each provision changed (it ran and moved the amount) */
  const provHits = useMemo(() => {
    const m = {};
    claims.forEach((d) => {
      if (d.trace) d.trace.steps.forEach((s2) => { if (s2.met && s2.r.tid) m[s2.r.tid] = (m[s2.r.tid] || 0) + 1; });
      const c = contracts.find((x) => x.id === d.contractId);
      if (!c || SCENARIO_OF[c.id]) return;
      (c.terms || []).forEach((t) => { if (!t.ruleKey || t.calcSpec || provOff[t.id] || !ruleOn[c.id + ":" + t.ruleKey] || !termInDates(t, d.dos)) return; const ok = t.ruleKey === "pta" ? d.cq || (d.lines || []).some((l) => l.cq) : t.ruleKey === "escalator" ? !c.escalatorStart || d.dos >= c.escalatorStart : true; if (ok) m[t.id] = (m[t.id] || 0) + 1; });
    });
    return m;
  }, [claims, contracts, ruleOn, provOff]);
  const hero = claims.find((c) => c.id === HERO_ID);
  const flowShown = !!upload && (upload !== "pdf" || !uploadStart || uploadReady);
  const toast = (m) => { setMsg(m); setTimeout(() => setMsg(""), 3800); };

  const publish = (c, quiet, approved = []) => {
    setContracts((prev) => [...prev.filter((x) => x.id !== c.id), c]);
    setRuleOn((p) => { const n = { ...p }; c.terms.forEach((x) => { if (x.ruleKey) n[c.id + ":" + x.ruleKey] = true; }); return n; });
    setCreatedTerms((p) => { const n = { ...p }; c.terms.forEach((x) => { if (!x.ruleKey && isRuleable(x)) n[x.id] = approved.includes(x.id) ? "draft" : false; }); return n; });
    setRuleLog((l) => [...approved.map((id) => ({ d: fmtDate(TODAY), t: `Rule added as draft: ${(c.terms.find((x) => x.id === id) || {}).summary} (${c.number})` })), ...l]);
    if (!quiet) toast(`Published ${c.masterPayer}: ${c.plans.length} plans, ${c.rows.length} rate rows. Its provisions are active in Automations.`);
  };
  const go = (k) => {
    const ch = CHAPTERS.find((x) => x.k === k);
    setChapter(k); setUpload(false); setAddModal(false); setFeeFlow(false); setPage(ch.page); setOpenClaim(null); setAppealIds(null); setDrawerRow(null); setDoc(null);
    if (["understand", "catch", "recover", "learn"].includes(k) && !loaded) { publish(CASCADIA_CANON, true, ruleIds(CASCADIA_CANON)); toast("Loaded the sample Cascadia contract and approved its rules so this step has data."); }
    if (k === "catch") { setView("cv-under"); setSel([]); }
    setPending(k);
  };
  useEffect(() => {
    if (!pending || !loaded) return;
    if (pending === "understand") { const r = contracts.find((c) => c.id === "cascadia").rows.find((x) => x.plan.toLowerCase().includes("choice") && x.cpt === "97110"); if (r) setDrawerRow(r.id); }
    if (pending === "recover") { setOpenClaim(HERO_ID); }
    setPending(null);
  }, [pending, loaded, contracts]);

  /* Approve a Requested provision: it joins its contract as published and active, and starts pricing claims */
  const prvSeq = useRef(900);
  const addProvision = (r, rowId) => {
    const c = contracts.find((x) => x.id === r.scope); if (!c) return null;
    const sent = ruleSentence(r, contracts);
    const spec = { match: r.match, conds: r.conds.filter((x) => x.field && x.op && x.field !== "Plan"), calc: { kind: r.calc.kind, value: Number(r.calc.value) || 0 } };
    const orig = r.editOf ? provRows(contracts, ruleOn).find((x) => x.id === r.editOf) : null;
    const keepName = !orig || (r.title && r.title !== orig.name);
    const term = { prvId: orig ? undefined : rowId, id: orig ? orig.tid : "ap-" + rowId, section: orig ? (c.terms.find((t) => t.id === orig.tid) || {}).section : "", category: r.calc.kind === "appeal" ? "Appeals" : "Rate", title: keepName ? r.title || "" : "", summary: r.explain || sent.then, when: sent.when, then: sent.then, start: r.start || "", end: r.end || "", priority: r.priority === "" ? 99 : Number(r.priority), calcSpec: spec };
    setContracts((prev) => prev.map((x) => (x.id !== c.id ? x : { ...x, terms: orig ? x.terms.map((t) => (t.id === orig.tid ? { ...t, ...term } : t)) : [...x.terms, term] })));
    return { c, orig };
  };
  const approveDraft = (rowId) => {
    const dr = ruleDrafts.find((x) => x.type === "provisions" && x.row.id === rowId); if (!dr || !dr.row.spec) return;
    const r = dr.row.spec, c = contracts.find((x) => x.id === r.scope); if (!c) { toast("Choose a contract for this provision first"); return; }
    const sent = ruleSentence(r, contracts);
    const spec = { match: r.match, conds: r.conds.filter((x) => x.field && x.op && x.field !== "Plan"), calc: { kind: r.calc.kind, value: Number(r.calc.value) || 0 } };
    const orig = r.editOf ? provRows(contracts).find((x) => x.id === r.editOf) : null;
    const keepName = !orig || (r.title && r.title !== orig.name);
    const term = { prvId: orig ? undefined : rowId, id: orig ? orig.tid : "ap-" + rowId, section: orig ? (c.terms.find((t) => t.id === orig.tid) || {}).section : "", category: r.calc.kind === "appeal" ? "Appeals" : "Rate", title: keepName ? r.title || "" : "", summary: r.explain || sent.then, when: sent.when, then: sent.then, start: r.start || "", end: r.end || "", priority: r.priority === "" ? 99 : Number(r.priority), calcSpec: spec };
    setContracts((prev) => prev.map((x) => (x.id !== c.id ? x : { ...x, terms: orig ? x.terms.map((t) => (t.id === orig.tid ? { ...t, ...term } : t)) : [...x.terms, term] })));
    setRuleDrafts((d) => d.filter((x) => x !== dr));
    toast(`Approved ${rowId}${orig ? ", " + orig.id + " updated" : ""}. It now prices claims on ${c.masterPayer}.`);
  };
  const reorderProvisions = (cid, ids) => {
    setContracts((prev) => prev.map((c) => (c.id !== cid ? c : { ...c, terms: c.terms.map((t) => (ids.includes(t.id) ? { ...t, priority: ids.indexOf(t.id) } : t)) })));
    const c = contracts.find((x) => x.id === cid);
    toast(`Run order updated on ${c ? c.number : "the contract"}. Its claims were repriced.`);
  };
  const setTermDates = (cid, tid, patch, name) => {
    setContracts((prev) => prev.map((c) => (c.id !== cid ? c : { ...c, terms: c.terms.map((t) => (t.id === tid ? { ...t, ...patch } : t)) })));
    toast(`Effective dates updated on ${name || "the provision"}`);
  };
  const editContract = (id, patch, label) => {
    let num = "";
    setContracts((prev) => prev.map((c) => {
      if (c.id !== id) return c;
      num = c.number;
      const n = { ...c, ...patch };
      if (patch.effectiveStart || patch.effectiveEnd) n.rows = c.rows.map((r) => ({ ...r, start: n.effectiveStart, end: n.effectiveEnd }));
      return n;
    }));
    toast(`${label} updated on ${num || "the contract"}`);
  };
  const startAppeal = (ids) => { setOpenClaim(null); setAppealIds(ids); };
  const submitAppeals = (ids, batch, bulk) => {
    setAppeals((p) => { const n = { ...p }; ids.forEach((id, i) => { n[id] = { id: bulk ? batch + "-" + (i + 1) : batch, status: "Submitted", on: TODAY }; }); return n; });
    setSel([]);
  };
  const respond = () => { setAppeals((p) => { const n = { ...p }; Object.keys(n).forEach((id) => { if (n[id].status === "Submitted") { const cl = CLAIMS.find((c) => c.id === id); n[id] = { ...n[id], status: cl.pattern === "bundling" ? "Denied" : "Won" }; } }); return n; }); toast("Payer responses received."); };
  const reset = () => { setContracts(DEFAULT_CONTRACTS); setSchedules([]); setFeeFlow(false); setRuleOn({ "summit:pta": true, "keystone:pta": true }); setCreatedTerms({}); setAppeals(SEED_APPEALS); setAssign({}); setCustomViews(DEFAULT_VIEWS); setGoals({ rate: null, dollars: null, win: null }); setDash("underpayments"); setClaimsPreset(null); setSel([]); setOpenClaim(null); setAppealIds(null); setDrawerRow(null); setDoc(null); setUpload(false); setAiHook(null); setView("workable"); go("load"); };
  const openDoc = (id, hl, page) => setDoc({ id, hl, page });
  const detail = openClaim ? claims.find((c) => c.id === openClaim) : null;
  const thread = hero ? (hero.appeal ? (hero.appeal.status === "Won" ? `${fmt(hero.variance)} recovered` : "Appeal submitted") : hero.status === "underpaid" ? `${fmt(hero.variance)} underpaid` : hero.status === "no_contract" ? "No contract on file" : "Paid as expected") : "";
  const auT = auView && auView.startsWith("new:") ? auView.slice(4) : auView;
  const building = page === "automations" && !!auView && auView.startsWith("new:");
  const crumb = page === "automations" && auView ? [{ l: "Automations", go: () => setAuView(null) }, { l: "Rules", go: () => setAuView(null) }, ...(auView.startsWith("new:") ? [{ l: auT === "provisions" ? "Provisions" : auT, go: () => { setSeed(null); setAuView(auT); } }, seed && seed.rule ? (seed.dry ? "Dry run " : "Edit ") + seed.rule.editOf : auT === "provisions" ? "Create New Provision" : "Create New Rule"] : auDetail && auT === "provisions" ? [{ l: "Provisions", go: () => setAuDetail(null) }, auDetail] : [auT === "provisions" ? "Provisions" : auT])] : appealIds ? ["Claims", appealIds.length === 1 ? appealIds[0] : "Appeal package"] : CRUMBS[page];
  const underAll = claims.filter((c) => c.status === "underpaid");
  const baseContext = `Page: ${CRUMBS[page].join(" / ")}. Contracts on file: ${contracts.map((c) => `${c.masterPayer} (${c.plans.map((p) => p.plan + ", " + METHOD[p.method] + (p.discountPct ? " " + p.discountPct + "%" : "") + (p.flatRate ? " $" + p.flatRate : "")).join("; ")}; appeals due within ${c.disputeDays} days of remittance)`).join(" | ")}. Sample claims: ${claims.length}; underpaid: ${underAll.length} totalling ${fmt(underAll.reduce((s, c) => s + c.variance, 0))}; high recoverability and open: ${underAll.filter((c) => c.level === "High" && !c.appeal).length}; appeals filed: ${claims.filter((c) => c.appeal).length}. Featured claim ${HERO_ID}: ${hero ? hero.reason : ""} Expected allowed is calculated per claim line from the contract (fee schedule x rate, then escalator and PTA rules) when the claim is created or submitted, and compared with the 835 when it posts. Axiom: the billing calculator retires into the new EMR, Axiom is not needed for claim level expected reimbursement, and can stay for planning through a Databricks feed.`;
  const basePrompts = { contracts: [{ q: "Which payers have contracts on file?" }, { q: "How is expected allowed calculated?" }], connections: [{ q: "Do we still need Axiom?" }, { q: "Which teams use the contract?" }], fees: [{ q: "Which fee schedules are loaded?" }, { q: "Which contracts use the Medicare schedule?" }], hierarchy: [{ q: "Which payers have more than one plan?" }], documents: [{ q: "Which contracts have a document on file?" }], claims: [{ q: "Which underpaid claims should I appeal first?" }, { q: `Why was ${HERO_ID} flagged?` }], dashboards: [{ q: "Which payer is furthest from peers?" }, { q: "How much is at risk this month?" }, { q: "Why did the rate fall in October?" }] }[page] || [];
  const wonTotal = claims.filter((c) => c.appeal && c.appeal.status === "Won").reduce((s, c) => s + c.variance, 0);

  return (
    <div className="app">
      <style>{CSS}</style>
      {presenter && (
        <div className="presenter">
          <div className="p-label">Presenter</div>
          <ol className="trail">
            {CHAPTERS.map((ch, i) => (
              <li key={ch.k} className={chapter === ch.k ? "cur" : CHAPTERS.findIndex((x) => x.k === chapter) > i ? "past" : ""}>
                <button onClick={() => go(ch.k)}><span className="pn">{i + 1}</span><span className="pl">{ch.label}</span></button>
              </li>
            ))}
          </ol>
          <div className="p-line">{CHAPTERS.find((x) => x.k === chapter).line}</div>
          <div className="p-thread" title="The claim we follow through the demo">
            <span className="muted">Following</span> <b>{HERO_ID}</b><span className="tag">{thread}</span>
            {wonTotal > 0 && <span className="tag moss">{fmt(wonTotal)} recovered in total</span>}
          </div>
          <button className="pbtn" onClick={respond} disabled={!Object.values(appeals).some((a) => a.status === "Submitted")} title="Demo control: the payer answers every open appeal">Simulate payer responses</button>
          <button className="pbtn" onClick={reset}>Reset</button>
          <button className="pbtn" onClick={() => setPresenter(false)} aria-label="Hide presenter bar">Hide</button>
        </div>
      )}
      
      <div className={"shell" + (flowShown || appealIds || feeFlow ? " flowing" : "") + (navOff || building ? " navoff" : "")}>
        {(navOff || building) && <IconRail page={page} onGo={(k) => { setPage(k); setOpenClaim(null); setAuView(null); setAuDetail(null); setSeed(null); }} onInert={() => toast("Not part of this demo")} onExpand={() => setNavOff(false)} />}
        <nav className="sidecol" aria-label="Main">
          <AirLogo />
          <div className="sidescroll">
            <ul className="snav-top">
              {NAV_TOP.map((it) => { const I = it.icon; return <li key={it.l}><button className="shead snav-ti" onClick={() => toast("Not part of this demo")}><I size={16} /><span>{it.l}</span>{it.badge && <span className="snav-badge" aria-label={it.badge + " open"}>{it.badge}</span>}</button></li>; })}
            </ul>
            {NAV.map((g) => {
              const Ic = g.icon, isOpen = navOpen[g.id];
              return (
                <div key={g.id} className="sgroup">
                  <button className="shead" aria-expanded={isOpen} onClick={() => setNavOpen({ ...navOpen, [g.id]: !isOpen })}><Ic size={16} /><span>{g.g}</span><ChevronDown size={16} className={isOpen ? "flip" : ""} /></button>
                  {isOpen && (
                    <div className="sbody"><span className="sline" />
                      <div className="slist">
                        {g.items.map((it) => (
                          <button key={it.l} className={"ni" + (it.k && it.keys.includes(page) ? " on" : "") + (it.k ? "" : " off")} onClick={() => { if (it.k) { setPage(it.k); setOpenClaim(null); setAuView(null); setAuDetail(null); setSeed(null); } else toast("Not part of this demo"); }}>
                            <span>{it.l}</span>{it.dot && <i className={"ndot " + it.dot} aria-hidden="true" />}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <div className="sfoot"><span className="avatar">LR</span><button className="icon" aria-label="Settings" onClick={() => toast("Not part of this demo")}><Settings size={16} /></button><span className="grow" /><button className="icon" aria-label="Help" onClick={() => toast("Not part of this demo")}><HelpCircle size={16} /></button></div>
        </nav>
        <div className="rightcol">
          <header className="hdr">
            <div className="hdr-l"><button className="icon hbtn" aria-label={navOff ? "Show navigation" : "Hide navigation"} aria-pressed={navOff} onClick={() => setNavOff(!navOff)}><PanelFilled /></button><div className="bc">{crumb.slice(0, -1).map((c, i) => <React.Fragment key={i}>{typeof c === "object" ? <button className="bc-link bc-btn" onClick={c.go}>{c.l}</button> : <span className="bc-link">{c}</span>}<span className="bc-sep">/</span></React.Fragment>)}<span className={"bc-cur" + (crumb.length > 2 ? " pill" : "")}>{crumb[crumb.length - 1]}</span></div></div>
            <div className="hdr-c"><button className="icon" aria-label="Notifications" onClick={() => toast("Not part of this demo")}><Bell size={16} /></button><button className="gsearch" onClick={() => toast("Not part of this demo")}><Search size={16} />Global Search<span className="kbd">⌘K</span></button></div>
            <div className="hdr-r"><button className="aitab icononly" aria-label="Voice" onClick={() => toast("Not part of this demo")}><ScribeGlyph /></button><button className="aitab" onClick={() => toast("Not part of this demo")}><Mic size={16} />Scribe</button><button className={"aitab" + (aiOpen ? " on" : "")} aria-pressed={aiOpen} onClick={() => setAiOpen(!aiOpen)}><Sparkles size={16} />Athelas AI</button></div>
          </header>
          <div className="workrow">
          <main className={"canvas" + (flowShown || appealIds || feeFlow ? " flowing" : PD_PAGES.includes(page) ? " pdc" : "")}>
            {appealIds ? <AppealPackageFlow key={appealIds.join()} ids={appealIds} claims={claims} setAiHook={setAiHook} onCancel={() => setAppealIds(null)} onSubmit={submitAppeals} onViewAppeals={() => { setAppealIds(null); setView("cv-appeals"); setSel([]); setPage("claims"); }} /> : feeFlow && !upload ? <FeeScheduleFlow key={String(feeFlow.hint)} hint={feeFlow.hint} existing={[...deriveSchedules(rawContracts), ...schedules]} contracts={rawContracts} schedules={schedules} setAiHook={setAiHook} onCancel={() => setFeeFlow(false)} onPublish={(s) => { setSchedules((p) => [...p.filter((x) => x.id !== s.id), s]); setFeeFlow(false); setPage("fees"); toast(`Published ${s.name}: ${s.rows} codes.`); }} /> : <>
            {upload && <div className={"flowhost" + (flowShown ? "" : " hide")}><AddContractFlow key={upload} mode={upload} start={upload !== "csv" ? uploadStart : null} setAiHook={setAiHook} onProgress={setUpProg} onSettled={() => setUpSettled(true)} onCancel={() => setUpload(false)} onPublish={(es, stay, pending) => { setPendingReview(pending && pending.length ? pending : []); if (es[0] && es[0].amend) { const e0 = es[0], am = e0.amend; let v = 2, num = ""; setContracts((prev) => prev.map((c) => { if (c.id !== am.baseId) return c; v = (c.version || 1) + 1; num = c.number; return { ...e0.contract, id: c.id, number: c.number, version: v, uploaded: "Today", original: c.original || c.uploaded, amendments: [...(c.amendments || []), { version: v, on: TODAY, file: am.name, reason: am.reason || (am.kept ? `${am.kept} change${am.kept === 1 ? "" : "s"} from ${am.name}` : "Edited from " + am.name) }] }; })); setUpload(false); setTimeout(() => toast(`Saved ${num} as v${v}. ${am.kept} of ${am.diffs.length} amendment changes kept.`), 0); return; } es.forEach((e) => publish(e.contract, true, e.approved)); if (!stay) setUpload(false); setChapter("understand"); const np = es.reduce((s, e) => s + (e.contract.terms || []).filter((t) => t.category !== "Appeals").length, 0); toast(`Published ${es.length} contract${es.length === 1 ? "" : "s"}. ${np} provision${np === 1 ? " is" : "s are"} now active in Automations.`); }} /></div>}
            {!flowShown && <>
            {page === "automations" ? (auView && auView.startsWith("new:") ? <RuleBuilder key={auView + (seed ? seed.key : "")} seed={seed} onExitDry={() => { const back = seed && seed.rule && seed.rule.editOf; setSeed(null); setAuView("provisions"); setAuDetail(back || null); }} type={auView.slice(4)} contracts={contracts} toast={toast} onCancel={() => { setSeed(null); setAuView(auView.slice(4)); }}
                onSubmit={(rs) => { const t = auView.slice(4);
                  if (t === "provisions") { const done = rs.map((r) => { const id = r.editOf || "PRV-" + prvSeq.current++; const out = addProvision(r, id); return out ? { id, ...out } : null; }).filter(Boolean); setSeed(null); setAuView(t); toast(done.length === 1 ? `${done[0].orig ? "Updated " + done[0].id : "Submitted " + done[0].id}. It now prices claims on ${done[0].c.masterPayer}.` : `Submitted ${done.length} provisions. They now price claims.`); return; }
                  setRuleDrafts((d) => [...rs.map((r, i) => { const c = contracts.find((x) => x.id === r.scope); const k = CALC_KINDS.find((x) => x[0] === r.calc.kind); return { type: t, row: { id: (t === "provisions" ? "PRV-" : "BIL-") + (900 + d.length + i), scope: c ? c.masterPayer : t === "provisions" ? "No contract" : "Athelas", scopeIcon: t === "provisions" ? Building2 : Globe, contract: c ? c.number : "", state: "Submitted", status: "Active", name: r.title || "Untitled " + (t === "provisions" ? "provision" : "rule"), calcs: [{ icon: t === "provisions" ? Sigma : Workflow, label: t === "provisions" ? `${k ? k[1].split(",")[0].replace(" (MPPR)", "") : r.calc.kind}${r.calc.value ? " · " + (k && k[2].startsWith("$") ? "$" + r.calc.value : r.calc.value + (k && k[2].startsWith("%") ? "%" : " " + (k ? k[2] : ""))) : ""}` : r.calc.kind }], more: 0, summary: r.explain, owner: "LR", pri: r.priority === "" ? null : Number(r.priority), start: r.start || "", end: r.end || "", spec: r, cidScope: r.scope } }; }), ...d]); setAuView(t); toast(`Submitted ${rs.length} rule${rs.length === 1 ? "" : "s"}.`); }} />
              : auView === "provisions" && auDetail && auRows.find((r) => r.id === auDetail) ? (() => { const row = auRows.find((r) => r.id === auDetail); const fresh = provRows(contracts, ruleOn).find((r) => r.id === row.id) || row; return <ProvisionDetail key={row.id} row={fresh} rows={auRows} contracts={contracts} toast={toast} onSetTermDates={setTermDates}
                  statusOf={(r) => provStatus[r.id] || r.status} onStatus={(v) => { setProvStatus({ ...provStatus, [row.id]: v }); { const c0 = contracts.find((x) => x.id === fresh.cid); const t0 = c0 && c0.terms.find((x) => x.id === fresh.tid); if (t0 && t0.ruleKey) setRuleOn((p) => ({ ...p, [c0.id + ":" + t0.ruleKey]: v === "Active" })); } setProvNotes({ ...provNotes, [row.id]: [...(provNotes[row.id] || []), { who: "Lorenza Ramirez", ini: "LR", text: `${v === "Active" ? "activated" : "deactivated"} this provision. Recalculated claims on ${row.scope}`, when: "Just now" }] }); toast(`${row.id} is now ${v.toLowerCase()}. Claims on ${row.scope} were recalculated.`); }}
                  notes={provNotes[row.id] || []} onNote={(n) => setProvNotes({ ...provNotes, [row.id]: [...(provNotes[row.id] || []), n] })} onNav={(id) => setAuDetail(id)}
                  onEdit={() => { const r = seedFromRow(fresh, contracts); if (r) { setSeed({ rule: r, key: Date.now() }); setAuDetail(null); setAuView("new:provisions"); } }}
                  onDryRun={() => { const r = seedFromRow(fresh, contracts); if (r) { setSeed({ rule: r, dry: true, key: Date.now() }); setAuDetail(null); setAuView("new:provisions"); } }} />; })()
              : auView ? <RuleListPage key={auView} type={auView} contracts={contracts} toast={toast} onSetTermDates={setTermDates} statusMap={provStatus} ruleOn={ruleOn} onReorder={reorderProvisions} hits={provHits} onApprove={approveDraft} onOpenRow={(id, rs) => { setAuRows(rs); setAuDetail(id); }} onNew={() => { setSeed(null); setAuView("new:" + auView); }} drafts={ruleDrafts.filter((d) => d.type === auView).map((d) => d.row)} /> : <AutomationsPage contracts={contracts} toast={toast} onOpenProvisions={() => setAuView("provisions")} onOpenType={(t) => setAuView(t)} />) : PD_PAGES.includes(page) ? (
              <div className="pd">
                <PracticeNav page={page} onGo={(k) => { setPage(k); setOpenClaim(null); }} onInert={() => toast("Not part of this demo")} />
                <section className="pd-main">
                  {page === "contracts" ? <ContractsPage onReorder={reorderProvisions} pendingReview={pendingReview} onResume={() => { setUploadStart({ items: pendingReview }); setPendingReview([]); setUpProg([]); setUpSettled(true); setUploadReady(true); setUpload("pdf"); }} onOpenProvisions={() => { setPage("automations"); setAuView("provisions"); }} onEdit={editContract} contracts={contracts} ruleOn={ruleOn} setRuleOn={setRuleOn} createdTerms={createdTerms} setCreatedTerms={setCreatedTerms} onUpload={(m) => (m === "csv" ? setUpload("csv") : setAddModal(true))} drawerRow={drawerRow} setDrawerRow={setDrawerRow} openDoc={openDoc} toast={toast} claims={claims} ruleLog={ruleLog} setRuleLog={setRuleLog} />
                    : page === "rvus" ? <RvuPage contracts={contracts} toast={toast} rvu={rvu} setRvu={setRvu} />
                    : page === "fees" ? <FeeSchedulesPage contracts={contracts} rawContracts={rawContracts} schedules={schedules} onLoad={(h) => setFeeFlow({ hint: h })} />
                    : page === "hierarchy" ? <PayerHierarchyPage contracts={contracts} />
                    : page === "documents" ? <DocumentsPage contracts={contracts} openDoc={openDoc} onUpload={(m) => (m === "csv" ? setUpload("csv") : setAddModal(true))} />
                    : <ConnectionsPage contracts={contracts} claims={claims} createdTerms={createdTerms} ruleOn={ruleOn} />}
                </section>
              </div>
            ) : (
              <>
                {page === "claims" && <ClaimsPage claims={claims} view={view} setView={setView} sel={sel} setSel={setSel} setOpenClaim={setOpenClaim} startAppeal={startAppeal} loaded={loaded} goLoad={() => go("load")} onAssign={(ids, v) => setAssign((p) => { const n = { ...p }; ids.forEach((id) => { n[id] = v; }); return n; })} toast={toast} onAnalytics={() => { setDash("underpayments"); setPage("dashboards"); }} preset={claimsPreset} onPresetUsed={() => setClaimsPreset(null)} customViews={customViews}
                  onSaveView={(v) => { const id = "cv" + Date.now(); setCustomViews((p) => [...p, { ...v, id }]); setView(id); toast(`Saved the view "${v.name}"`); }}
                  onUpdateView={(id, patch) => { setCustomViews((p) => p.map((x) => (x.id === id ? { ...x, ...patch } : x))); toast("View updated"); }}
                  onDeleteView={(id) => { setCustomViews((p) => p.filter((x) => x.id !== id)); setView("workable"); toast("View deleted"); }} />}
                {page === "dashboards" && <DashboardsPage claims={claims} contracts={contracts} goals={goals} setGoals={setGoals} dash={dash} setDash={setDash} toast={toast} onOpenClaim={(id) => { setPage("claims"); setOpenClaim(id); }} onOpenClaims={(f) => { const onlyUnder = f.length === 1 && f[0].k === "status" && f[0].v === "Underpaid"; if (onlyUnder) { setView("cv-under"); } else { setClaimsPreset({ filters: f, nonce: Date.now() }); setView("workable"); } setSel([]); setPage("claims"); }} />}
              </>
            )}
            </>}</>}
          </main>
          {aiOpen && <AssistantPanel context={aiHook ? aiHook.context : baseContext} prompts={aiHook ? aiHook.prompts : basePrompts} onClose={() => setAiOpen(false)} />}
          </div>
        </div>
      </div>
      {detail && page === "claims" && <ClaimFlyout d={detail} onClose={() => setOpenClaim(null)} startAppeal={startAppeal} openDoc={openDoc} />}
                  {doc && <DocModal doc={doc} contracts={contracts} onClose={() => setDoc(null)} />}
      {addModal && <AddContractModal contracts={contracts} onClose={() => setAddModal(false)}
        onContinue={(st) => { setAddModal(false); setUploadStart(st); setUpProg([]); setUpSettled(false); setUploadReady(false); setUpload("pdf"); }}
        onAmend={(id, file, reason, sample) => { setAddModal(false); setUploadStart({ amend: { base: contracts.find((c) => c.id === id), name: file, reason, sample } }); setUpProg([]); setUpSettled(true); setUploadReady(true); setUpload("amend"); }} />}
      {upload && !flowShown && <UploadLoading prog={upProg} settled={upSettled} onDone={() => setUploadReady(true)} onCancel={() => setUpload(false)} />}
      {msg && <div className="toast" role="status">{msg}</div>}
    </div>
  );
}

/* ============================================================
   Styles
   ============================================================ */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&family=Source+Serif+4:wght@400;600&display=swap');
.app{
/* Design System 3.0 tokens (Theme collection) */
--fg1:#1f1f1f;--fg2:#454545;--fg3:#737373;--fg-dis:rgba(0,0,0,.4);--fg-accent:#1132ee;--on-accent:#fff;
--bs:rgba(0,0,0,.1);--bst:rgba(0,0,0,.2);
--base:#fff;--solid2:#f5f5f5;--tonal:#f1f3fe;--d5:rgba(0,0,0,.05);--d10:rgba(0,0,0,.1);
--accent:#1132ee;--accent-h:#0d27c0;--accent-sub:rgba(17,50,238,.1);--accent-sub-h:rgba(17,50,238,.06);
--danger:#b52b2b;--danger-sub:rgba(181,43,43,.1);--info:#416bcf;--info-sub:rgba(65,107,207,.1);
--t-red:rgba(181,43,43,.1);--t-orange:rgba(194,112,35,.1);--t-yellow:rgba(199,162,42,.1);--t-green:rgba(42,153,83,.1);--t-teal:rgba(36,147,136,.1);--t-blue:rgba(65,107,207,.1);--t-purple:rgba(174,66,176,.1);--t-neutral:rgba(89,89,89,.1);
--r-soft:8px;--r-semi:4px;--r-extra:12px;--r-card:16px;--r-full:100px;
font-family:'Geist',system-ui,-apple-system,'Segoe UI',sans-serif;color:var(--fg1);font-size:13px;line-height:1.6;height:100vh;display:flex;flex-direction:column;background:var(--tonal);font-variant-numeric:tabular-nums;position:relative}
.app *{box-sizing:border-box}
.app button{font-family:inherit;font-size:inherit;color:inherit;cursor:pointer}
.app :focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.b{font-weight:500}.muted{color:var(--fg3)}.small{font-size:12px;line-height:1.4}.grow{flex:1}.nowrap{white-space:nowrap}.r{text-align:right}.mt{margin-top:18px}.pad{padding:14px}
.neg{color:var(--danger)}.warn{color:var(--fg1);font-weight:600}.moss{color:inherit}
.row{display:flex;align-items:center}.gap{gap:8px}.between{justify-content:space-between}.wrap{flex-wrap:wrap}
.inl{vertical-align:-2px;margin-right:6px}
h1{font-size:18px;font-weight:600;line-height:1.2;margin:0}.h2{font-size:18px;font-weight:600;line-height:1.3}.h3{font-size:14px;font-weight:600;margin-bottom:4px}
.crumb{font-size:12px;color:var(--fg3);line-height:1.4}.pagehead .crumb{display:none}

/* presenter bar (demo chrome, dark tokens so it never reads as product UI) */
.presenter{display:flex;align-items:center;gap:16px;background:#141414;color:#e5e5e5;padding:6px 14px;flex-wrap:wrap}
.p-label{font-weight:600;font-size:12px;color:#8a8a8a}
.trail{display:flex;list-style:none;margin:0;padding:0;gap:0;align-items:center}
.trail li{display:flex;align-items:center}
.trail li+li:before{content:"";width:16px;height:1px;background:rgba(255,255,255,.25);margin:0 2px}
.trail li.past+li:before,.trail li.cur:before{background:#e5e5e5}
.trail button{display:flex;align-items:center;gap:6px;border:0;background:transparent;padding:2px 10px 2px 4px;border-radius:var(--r-full);color:#e5e5e5;height:28px}
.trail button:hover{background:rgba(255,255,255,.1)}
.trail .pn{width:20px;height:20px;border-radius:50%;border:1px solid rgba(255,255,255,.4);display:grid;place-items:center;font-size:11px;font-weight:500}
.trail li.past .pn{background:#e5e5e5;color:#141414;border-color:#e5e5e5}
.trail li.cur button{background:var(--accent);color:#fff}.trail li.cur .pn{border-color:#fff}
.trail .pl{font-weight:500}
.p-line{color:#b5b5b5;flex:1;min-width:200px}
.p-thread{display:flex;align-items:center;gap:6px;background:rgba(255,255,255,.08);border-radius:var(--r-soft);padding:2px 10px;height:28px}
.p-thread .muted{color:#9a9a9a}
.p-thread .tag{background:rgba(215,98,104,.2);color:#f0a3a6;border-radius:var(--r-soft);padding:0 8px;font-weight:500;font-size:12px}
.p-thread .tag.moss{background:rgba(95,199,133,.18);color:#8fdcab}
.pbtn{border:1px solid rgba(255,255,255,.2);background:transparent;border-radius:var(--r-full);padding:0 12px;height:28px;color:#e5e5e5}.pbtn:hover{background:rgba(255,255,255,.1)}
.showp{position:absolute;left:8px;bottom:52px;z-index:5;border:1px solid var(--bst);background:var(--base);border-radius:var(--r-full);padding:0 12px;height:28px;font-size:12px}

/* Air app shell */
.shell{flex:1;display:grid;grid-template-columns:232px 1fr;min-height:0;background:var(--tonal)}
.sidecol{display:flex;flex-direction:column;gap:16px;padding:8px;min-height:0}
.logo{font-weight:600;font-size:20px;letter-spacing:-.02em;padding:0 8px;height:32px;display:flex;align-items:center}
.sidescroll{flex:1;overflow:auto;border-bottom:1px solid var(--bs)}
.sgroup{display:flex;flex-direction:column;margin-bottom:4px}
.shead{display:flex;align-items:center;gap:6px;height:30px;width:100%;padding:0;border:0;background:transparent;text-align:left;font-weight:500;font-size:14px;color:var(--fg2);cursor:pointer}
.shead:hover{color:var(--fg1)}
.shead .flip{transform:rotate(180deg);margin-left:2px}
.sbody{display:flex}.sline{width:1px;background:var(--d10);margin:0 12px 12px 8px}
.slist{flex:1;display:flex;flex-direction:column;gap:2px;padding-bottom:12px;min-width:0}
.ni{display:flex;align-items:center;gap:6px;width:100%;text-align:left;background:transparent;border:0;color:var(--fg2);padding:0 8px;height:28px;border-radius:var(--r-soft);overflow:hidden;white-space:nowrap}
.ni span{overflow:hidden;text-overflow:ellipsis;flex:1;min-width:0}
.ni.off{cursor:default}
.ndot{width:10px;height:10px;border-radius:50%;flex:none}.ndot.peach{background:#EBDDD3}.ndot.blue{background:#B9C1F3}
.ni.on .ndot.peach{background:#DACBC9}
.ni:hover{background:var(--d5)}.ni.on{background:var(--accent-sub);color:var(--fg-accent);font-weight:500}
.sfoot{display:flex;align-items:center;height:36px;padding-top:8px}
.avatar{width:28px;height:28px;border-radius:50%;border:1px solid var(--bst);display:grid;place-items:center;font-size:11px;font-weight:500;background:var(--base)}
.rightcol{display:flex;flex-direction:column;min-width:0;min-height:0;padding:0 8px 8px 0}
.hdr{display:flex;align-items:center;justify-content:space-between;padding:4px 0;position:relative;height:36px;flex:none}
.hdr-l,.hdr-r{display:flex;align-items:center;gap:6px}
.hdr-l svg{color:var(--fg2);margin:0 6px}
.bc{display:flex;align-items:center}.bc-link{color:var(--fg3)}.bc-sep{color:var(--bst);padding:0 12px 0 12px}.bc-cur{font-weight:500}
.hdr-c{position:absolute;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:4px;top:4px;color:var(--fg2)}
.gsearch{display:flex;align-items:center;gap:4px;justify-content:center;width:320px;background:var(--d5);border-radius:var(--r-soft);padding:3px 6px;color:var(--fg3);position:relative}
.kbd{position:absolute;right:10px;font-size:12px;color:var(--fg-dis)}
.aitab{display:flex;align-items:center;gap:6px;height:28px;padding:0 8px;color:var(--fg-accent);font-weight:500}
.canvas{flex:1;min-height:0;overflow:auto;background:var(--base);border:1px solid var(--bs);border-radius:var(--r-soft);position:relative}
.page{padding:20px 24px 40px;max-width:1500px}
.pagehead{display:flex;align-items:flex-end;justify-content:space-between;margin-bottom:12px}

/* buttons, tags, tabs (DS: Button, Tag, Solid Tab Menu) */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:4px;height:28px;border:1px solid var(--bs);background:var(--base);border-radius:var(--r-full);padding:0 14px;font-weight:500;white-space:nowrap}
.btn:hover:not(:disabled){background:var(--d5)}
.btn.primary{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}.btn.primary:hover:not(:disabled){background:var(--accent-h)}
.btn:disabled{opacity:.4;cursor:not-allowed}
.icon{border:0;background:transparent;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;color:var(--fg2)}.icon:hover{background:var(--d5)}
.link{border:0;background:transparent;color:var(--fg-accent);font-weight:500;padding:0;height:28px}.link:hover{text-decoration:underline;text-underline-offset:2px}
.chip{display:inline-flex;align-items:center;gap:4px;height:24px;border-radius:var(--r-soft);padding:0 8px;font-size:13px;font-weight:500;background:var(--t-neutral);color:var(--fg1);margin-left:4px;white-space:nowrap}
.chip:first-child{margin-left:0}
.chip.teal{background:var(--t-teal)}.chip.navy{background:var(--t-blue)}.chip.plum{background:var(--t-purple)}.chip.amber{background:var(--t-yellow)}.chip.rust{background:var(--t-red)}.chip.moss{background:var(--t-green)}.chip.grey{background:var(--t-neutral)}
.sw{width:34px;height:20px;border-radius:10px;border:0;background:rgba(0,0,0,.25);position:relative;padding:0;flex:none}
.sw span{position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:#fff;transition:left .15s}
.sw.on{background:var(--accent)}.sw.on span{left:16px}
.seg{display:inline-flex;gap:8px;align-items:center}
.seg button{height:28px;padding:0 6px;border:0;border-radius:var(--r-soft);background:transparent;color:var(--fg2)}
.seg button:hover:not(.on){background:var(--d5)}.seg button.on{background:var(--accent-sub);color:var(--fg-accent)}
.tabs{display:flex;gap:8px;align-items:center;margin-bottom:12px}
.tabs button{height:28px;padding:0 6px;border:0;border-radius:var(--r-soft);background:transparent;color:var(--fg2);display:flex;align-items:center;gap:4px}
.tabs button:hover:not(.on){background:var(--d5)}.tabs button.on{background:var(--accent-sub);color:var(--fg-accent)}
.badge,.cnt{background:var(--d10);border-radius:10px;padding:0 6px;font-size:12px;line-height:18px;color:var(--fg1)}
.badge{background:var(--t-yellow);font-weight:600}
.search{display:flex;align-items:center;gap:6px;border-radius:6px;background:var(--d5);padding:0 8px;height:28px;width:300px;color:var(--fg3)}
.search input{border:0;outline:0;flex:1;font:inherit;background:transparent;color:var(--fg1)}

/* tables (DS: Data Table, Table Row compact, Table Heading Cell) */
.tblwrap{background:var(--base);border:1px solid var(--bs);border-radius:var(--r-soft);overflow:auto;max-width:100%}
.tblwrap.tall{max-height:calc(100vh - 360px)}.tblwrap.short{max-height:240px;margin-top:10px}
.tbl{border-collapse:separate;border-spacing:0;width:100%;font-size:13px}
.tbl th{position:sticky;top:0;background:var(--solid2);text-align:left;font-weight:400;color:var(--fg1);padding:0 8px;height:28px;border-bottom:1px solid var(--bs);white-space:nowrap;z-index:1}
.tbl td{padding:4px 8px;height:36px;border-bottom:1px solid var(--bs);vertical-align:middle;color:var(--fg2)}
.tbl tbody tr:last-child td{border-bottom:0}
.tbl th.r,.tbl td.r{text-align:right}

.tbl .sub{display:inline;margin-left:6px;font-size:12px;line-height:1.4;color:var(--fg3);font-weight:400}
.tbl td.b{color:var(--fg1)}

.clickrow{cursor:pointer}.clickrow:hover td{background:var(--accent-sub-h)}.clickrow.active td{background:var(--accent-sub)}
.empty{text-align:center;color:var(--fg3);padding:28px}
.answer td{vertical-align:middle}

/* score cards */
.kpis,.summary{display:flex;gap:12px;align-items:stretch;margin-bottom:12px;flex-wrap:wrap}
.kpis>div,.summary>div:not(.grow):not(.row){background:var(--base);border:1px solid var(--bs);border-radius:var(--r-extra);padding:10px 16px;min-width:150px}
.summary>.row{align-self:center}
.kv{font-size:22px;font-weight:600;line-height:1.2;letter-spacing:-.01em}.kl{font-size:12px;line-height:1.4;color:var(--fg3);max-width:260px}
.scale{max-width:360px}
.banner{display:flex;align-items:center;gap:12px;border-radius:var(--r-semi);padding:6px 12px;margin-bottom:12px;border-left:4px solid var(--info);background:var(--info-sub)}
.banner.amber{border-left-color:#c7a22a;background:rgba(199,162,42,.12);color:var(--fg1)}.banner span{flex:1}

/* contracts */
.page-tabs{margin-top:4px}
.cols{display:grid;grid-template-columns:230px 1fr;gap:16px;align-items:start}
.tree{background:var(--base);border:1px solid var(--bs);border-radius:var(--r-soft);padding:8px}
.tree-title{font-weight:500;color:var(--fg3);font-size:12px;padding:2px 8px 6px}
.tn{display:block;width:100%;text-align:left;border:0;background:transparent;padding:0 8px;height:28px;border-radius:var(--r-soft);color:var(--fg2)}
.tn:hover{background:var(--d5)}.tn.on{background:var(--accent-sub);color:var(--fg-accent);font-weight:500}
.tn-row{display:flex;align-items:center}.tw{border:0;background:transparent;padding:2px;color:var(--fg3);display:grid;place-items:center}
.lvl2{padding-left:20px}.lvl3{padding-left:12px;display:flex;justify-content:space-between;align-items:center}.pt{font-size:11px;color:var(--fg3)}
.toolbar{display:flex;align-items:center;gap:14px;margin-bottom:10px}
.content{min-width:0}
.termgroup{margin-bottom:22px}.term{background:var(--base);border:1px solid var(--bs);border-radius:var(--r-soft);padding:12px 14px;margin-bottom:10px}
.term-top{display:flex;align-items:center;gap:10px;margin-bottom:10px}
.rulebox{display:grid;grid-template-columns:130px 1fr auto;gap:12px;align-items:center;background:var(--tonal);border:1px solid var(--accent-sub);border-radius:var(--r-soft);padding:10px 12px}
.rule-l{display:flex;gap:6px;align-items:center;color:var(--fg-accent)}
.rule-b .k{display:inline-block;width:44px;color:var(--fg3);font-weight:500}
.termrow{display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--bs)}

/* drawer + modal (DS: Drawer, Modal, Overlay) */
.drawer{position:fixed;top:0;right:0;bottom:0;width:480px;background:var(--base);border-left:1px solid var(--bs);box-shadow:0 2px 16px rgba(0,0,0,.12);z-index:20;display:flex;flex-direction:column}
.drawer.wide{width:600px}
.drawer-head{display:flex;justify-content:space-between;gap:12px;padding:16px 20px;border-bottom:1px solid var(--bs)}
.drawer-body{padding:16px 20px;overflow:auto;display:flex;flex-direction:column;gap:14px}
.whatif{display:flex;gap:24px}.k{font-size:12px;color:var(--fg3);margin-bottom:3px;line-height:1.4}
.chain{display:flex;flex-direction:column;border:1px solid var(--bs);border-radius:var(--r-soft);overflow:hidden}
.node{display:flex;align-items:center;gap:12px;padding:8px 14px;border-bottom:1px solid var(--bs);background:var(--base)}
.node.rule{background:var(--tonal)}.node.rule.off{background:var(--solid2);color:var(--fg3)}.node.rule.off .node-v{text-decoration:line-through}
.node-main{flex:1}.node-v{font-family:'Geist Mono',ui-monospace,monospace;font-weight:500;min-width:70px;text-align:right}
.node.total{background:#141414;color:#e5e5e5;border:0}.node.total .muted{color:#9a9a9a}.node.total .node-v{font-size:18px}
.note{display:flex;gap:8px;color:var(--fg3);font-size:12px;line-height:1.4}
.impact{display:flex;gap:12px;border-top:1px solid var(--bs);padding-top:12px}
.facts{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.facts>div{background:var(--solid2);border-radius:var(--r-soft);padding:8px 10px}.facts .v{font-size:16px;font-weight:600}
.why{background:var(--danger-sub);border-left:4px solid var(--danger);border-radius:var(--r-semi);padding:8px 12px;display:flex;flex-direction:column;gap:3px}
.ccard{border:1px solid var(--bs);border-radius:var(--r-soft);padding:10px 12px;display:flex;flex-direction:column;gap:3px}
.quote{border-left:3px solid var(--accent);padding-left:10px;margin-top:6px;color:var(--fg1)}
.modal{position:fixed;inset:0;background:rgba(20,20,20,.45);z-index:30;display:grid;place-items:center;padding:20px}
.modal-card{background:var(--base);border:1px solid var(--bs);border-radius:var(--r-card);width:min(760px,100%);max-height:94vh;display:flex;flex-direction:column;box-shadow:0 2px 16px rgba(0,0,0,.2);overflow:hidden}
.modal-card.wide{width:min(1240px,100%);height:min(780px,94vh)}.modal-card.doc{width:min(760px,100%);height:min(780px,94vh)}.modal-card.appeal{width:min(820px,100%)}
.modal-head{display:flex;justify-content:space-between;padding:16px 20px;border-bottom:1px solid var(--bs)}
.steps{display:flex;gap:14px;margin-top:6px;color:var(--fg3);font-size:13px}.step{display:flex;align-items:center;gap:4px}.step.cur{color:var(--fg1);font-weight:500}.step.done{color:var(--fg-accent)}
.choose{padding:28px;display:flex;flex-direction:column;gap:12px;align-items:center;justify-content:center;flex:1}
.drop{border:1px dashed var(--bst);border-radius:var(--r-card);padding:40px 60px;display:flex;flex-direction:column;align-items:center;gap:8px;background:var(--tonal);color:var(--fg-accent)}
.drop .muted{max-width:380px;text-align:center}.drop .b{color:var(--fg1)}
.split{flex:1;display:grid;grid-template-columns:42% 1fr;min-height:0}
.left{background:var(--solid2);overflow:auto;padding:16px;border-right:1px solid var(--bs)}
.right{overflow:auto;padding:16px 18px;min-width:0}
.paper{background:#fff;border:1px solid var(--bs);box-shadow:0 1px 4px rgba(0,0,0,.08);padding:30px 34px;font-family:'Source Serif 4',Georgia,serif;font-size:13px;line-height:1.65;color:var(--fg1)}
.paper-title{font-family:'Geist',sans-serif;font-size:12px;color:var(--fg3);margin-bottom:12px}
.paper-body{white-space:pre-wrap}
.pdfcard{display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center;padding:50px;font-family:'Geist',sans-serif}
.hl{background:transparent;color:inherit}.hl.off{background:transparent}.hl:not(.off){background:rgba(199,162,42,.25);border-radius:2px}.hl.active{background:rgba(199,162,42,.55);box-shadow:0 0 0 2px rgba(199,162,42,.55)}
.stages{display:flex;flex-direction:column;gap:12px;padding:10px 6px}
.stage{display:flex;align-items:center;gap:10px;color:var(--fg3)}.stage.cur{color:var(--fg1);font-weight:500}.stage.done{color:var(--fg2)}.stage.done svg{color:#2a9953}
.dot{width:16px;height:16px;border-radius:50%;border:1.5px solid var(--bst)}
.spin{animation:spin 1s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}
.livebar{display:flex;align-items:center;gap:6px;font-size:12px;padding:3px 10px;border-radius:var(--r-soft);margin-bottom:10px;width:fit-content}
.livebar.live{background:var(--accent-sub);color:var(--fg-accent)}.livebar.cached{background:var(--t-yellow);color:var(--fg1)}
.review{display:flex;flex-direction:column;min-height:100%}
.foot{display:flex;justify-content:space-between;align-items:center;margin-top:auto;padding-top:14px;border-top:1px solid var(--bs)}
.qa{display:flex;flex-direction:column;gap:2px}.qarow{display:flex;gap:10px;padding:9px 0;border-bottom:1px solid var(--bs)}.review-item{background:var(--t-yellow);padding:10px;border-radius:var(--r-soft);margin-top:6px;border:0;cursor:pointer}
.okc{color:#2a9953}.warnc{color:#c7a22a}
.docbody{flex:1;overflow:auto;padding:16px;background:var(--solid2)}
.appeal-body{padding:18px 22px;display:flex;flex-direction:column;gap:14px;overflow:auto}
.letter{display:flex;flex-direction:column;gap:10px}.letter textarea{width:100%;min-height:290px;border:1px solid var(--bst);border-radius:var(--r-soft);padding:12px;font:inherit;line-height:1.55;resize:vertical;color:var(--fg1)}
.pre{white-space:pre-wrap;font-family:inherit;background:var(--solid2);border:1px solid var(--bs);border-radius:var(--r-soft);padding:12px;margin:6px 0 12px}
.attach{display:flex;flex-direction:column;gap:5px}.attach label{display:flex;gap:8px;align-items:center}
.group{background:var(--solid2);border-radius:var(--r-soft);padding:8px 12px;margin-top:8px}
.donebox{padding:40px;display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center}
.app input[type=checkbox]{accent-color:#1132ee;width:16px;height:16px}

/* analytics */
.panel{background:var(--base);border:1px solid var(--bs);border-radius:var(--r-soft);padding:14px 18px;margin-bottom:14px}
.two{display:grid;grid-template-columns:1.2fr 1fr;gap:28px;margin-top:8px}
.reason{display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid var(--bs)}
.linkrow{display:flex;gap:12px;justify-content:space-between;width:100%;border:0;background:transparent;padding:6px 4px;border-bottom:1px solid var(--bs);text-align:left}.linkrow:hover{background:var(--accent-sub-h)}
.cohort{display:flex;flex-direction:column;gap:14px;margin-top:14px}
.crow{display:grid;grid-template-columns:190px 1fr 190px 130px;gap:14px;align-items:center}
.ctrack{position:relative;height:10px;background:var(--d5);border-radius:5px}
.cband{position:absolute;top:0;bottom:0;background:rgba(17,50,238,.18);border-radius:5px}
.cmed{position:absolute;top:-3px;bottom:-3px;width:2px;background:var(--fg3)}
.cyou{position:absolute;top:-4px;width:18px;height:18px;margin-left:-9px;border-radius:50%;background:var(--accent);border:3px solid #fff;box-shadow:0 0 0 1px var(--accent)}.cyou.hot{background:var(--danger);box-shadow:0 0 0 1px var(--danger)}

/* connections */
.lead{margin-bottom:14px;max-width:640px}
.hub{display:grid;grid-template-columns:260px 1fr;gap:16px;align-items:stretch}
.hubcore{background:#141414;color:#e5e5e5;border-radius:var(--r-extra);padding:18px;display:flex;flex-direction:column;gap:6px;justify-content:center}.hubcore .muted{color:#9a9a9a}
.uses{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.use{background:var(--base);border:1px solid var(--bs);border-radius:var(--r-extra);padding:12px 14px;display:flex;flex-direction:column;gap:6px}.stat{margin-top:auto;font-weight:500;color:var(--fg1)}
.flow{display:flex;align-items:center;gap:0;margin-top:16px;flex-wrap:wrap}
.fnode{border:1px solid var(--bs);background:var(--tonal);border-radius:var(--r-soft);padding:12px 16px;min-width:200px}
.fedge{display:flex;flex-direction:column;align-items:center;min-width:150px;font-size:12px;color:var(--fg3);padding:0 8px}.fedge i{display:block;width:100%;height:2px;background:var(--accent);position:relative;margin-top:4px}.fedge i:after{content:"";position:absolute;right:-1px;top:-4px;border-left:8px solid var(--accent);border-top:5px solid transparent;border-bottom:5px solid transparent}

/* Practice Data secondary menu */
.pd{display:grid;grid-template-columns:208px 1fr;min-height:100%}
.subnav{padding:16px 12px;border-right:1px solid var(--bs);display:flex;flex-direction:column;gap:2px;align-self:stretch}
.sub-h{font-size:16px;font-weight:500;padding:0 12px 12px}
.sub-i{display:block;width:100%;text-align:left;height:36px;padding:0 12px;border:0;background:transparent;border-radius:var(--r-soft);color:var(--fg1);font-size:13px}
.sub-i:hover{background:var(--d5)}.sub-i.on{background:var(--accent-sub);color:var(--fg-accent);font-weight:500}
.pd-main{min-width:0}
.pd .page{padding:16px 24px 40px;max-width:none}
.pd .pagehead{padding-bottom:12px;border-bottom:1px solid var(--bs);margin-bottom:14px;align-items:center}
.sfoot{gap:10px;color:var(--fg2)}
.avatar{background:var(--accent-sub);color:var(--fg-accent);border:0}
@media (max-width:1000px){.pd{grid-template-columns:1fr}.subnav{flex-direction:row;flex-wrap:wrap;border-right:0;border-bottom:1px solid var(--bs)}.sub-h{width:100%}.sub-i{width:auto}}

/* split button + menu (DS: Button group, Menu) */
.tabrow{display:flex;justify-content:space-between;align-items:flex-start;gap:12px}
.tabact{display:flex;align-items:center;gap:8px;margin-bottom:12px}
.sbtn-wrap{position:relative}
.sbtn{display:inline-flex;border-radius:var(--r-full);overflow:hidden;background:var(--accent)}
.sbtn button{border:0;background:transparent;color:var(--on-accent);height:28px;display:inline-flex;align-items:center;gap:4px;font-weight:500}
.sbtn-main{padding:0 14px}.sbtn-main:hover,.sbtn-caret:hover{background:var(--accent-h)}
.sbtn-caret{width:30px;justify-content:center;background:rgba(0,0,0,.25)!important;border-left:1px solid rgba(255,255,255,.18)!important}
.sbtn-caret:hover{background:rgba(0,0,0,.4)!important}
.menu{position:absolute;right:0;top:34px;z-index:15;background:var(--base);border:1px solid var(--bs);border-radius:var(--r-card);box-shadow:0 2px 16px rgba(0,0,0,.12);padding:6px;min-width:220px}
.menu-i{display:flex;align-items:center;gap:10px;width:100%;height:36px;padding:0 12px;border:0;background:transparent;border-radius:var(--r-soft);text-align:left;color:var(--fg1)}
.menu-i:hover{background:var(--d5)}

/* Athelas AI panel + full-page add-contract flow */
.shell.flowing{grid-template-columns:1fr}.shell.flowing .sidecol{display:none}
.workrow{flex:1;display:flex;gap:8px;min-height:0}
.workrow .canvas{flex:1;min-width:0}
.canvas.flowing{overflow:hidden}
.aitab{border:0;background:transparent;border-radius:var(--r-soft)}.aitab.on{background:var(--accent-sub)}
.aipanel{width:276px;flex:none;display:flex;flex-direction:column;align-items:center;min-height:0;padding:8px 4px 0 4px}
.aiscroll{flex:1;min-height:0;overflow:auto;width:100%;display:flex;flex-direction:column;justify-content:center}
.aihello{display:flex;flex-direction:column;align-items:center;text-align:center;gap:4px}
.aigreet{font-size:18px;font-weight:600;margin-top:12px}
.aiprompts{display:flex;flex-direction:column;gap:10px;margin-top:36px}
.aiprompts .link{height:auto;line-height:1.4;text-align:center}
.aiteach{margin:12px 0}
.aichat{display:flex;flex-direction:column;gap:10px;padding:8px 4px;justify-content:flex-start;align-self:stretch}
.aiscroll:has(.aichat){justify-content:flex-start}
.aimsg{display:flex;gap:6px;font-size:13px;line-height:1.5}.aimsg.a svg{color:var(--fg-accent);flex:none;margin-top:3px}
.aimsg.u{align-self:flex-end;background:var(--accent-sub);border-radius:12px 12px 4px 12px;padding:6px 10px;max-width:92%}
.aichips{display:flex;flex-direction:column;gap:6px;width:100%;margin:8px 0}
.aichip{border:1px solid var(--bs);background:var(--base);border-radius:var(--r-full);padding:2px 12px;text-align:left;font-size:12px;line-height:1.5}.aichip:hover{background:var(--d5)}
.aibox{width:100%;background:var(--base);border:1px solid var(--bs);border-radius:var(--r-extra);padding:10px 12px;display:flex;flex-direction:column;gap:10px;margin-bottom:4px}
.aibox input{border:0;outline:0;font:inherit;background:transparent;color:var(--fg1)}
.send{width:28px;height:28px;border-radius:50%;border:0;background:var(--accent);color:#fff;display:grid;place-items:center}.send:disabled{opacity:.4;cursor:not-allowed}
.icon.sel{background:var(--accent-sub);color:var(--fg-accent)}

.flowwrap{display:flex;flex-direction:column;height:100%;min-height:0}
.fhead{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:8px 16px 8px 20px;border-bottom:1px solid var(--bs);flex:none}
.fbc{display:flex;align-items:center}
.fhead-r{display:flex;align-items:center;gap:12px}
.vdiv{width:1px;height:20px;background:var(--bs)}
.cancel{border:0;background:transparent;color:var(--danger);font-weight:500;height:28px;padding:0 8px;border-radius:var(--r-full)}.cancel:hover{background:var(--danger-sub)}
.stepwrap{position:relative}
.stepbtn{height:28px;border:1px solid var(--accent);color:var(--fg-accent);background:var(--base);border-radius:var(--r-full);padding:0 12px;display:flex;align-items:center;gap:4px;font-weight:500}
.stepmenu{right:auto;left:0;top:34px;min-width:240px;padding:6px}
.step-i{display:flex;align-items:flex-start;gap:10px;width:100%;border:0;background:transparent;text-align:left;padding:8px 10px;border-radius:var(--r-soft)}
.step-i:hover:not(:disabled){background:var(--d5)}.step-i.on{background:var(--accent-sub)}.step-i:disabled{opacity:.5;cursor:not-allowed}
.stepnum{width:16px;height:16px;border:1px solid var(--fg2);border-radius:var(--r-semi);display:grid;place-items:center;font-size:11px;margin-top:3px;flex:none}
.step-i.on .stepnum{background:var(--accent);border-color:var(--accent);color:#fff}
.step-i .sub{display:block;font-size:12px;color:var(--fg3);line-height:1.4}
.emptyfull{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:24px;text-align:center}
.emptyicon{width:64px;height:64px;border-radius:50%;background:var(--accent-sub);color:var(--fg-accent);display:grid;place-items:center}
.emptycopy{max-width:480px;margin:0}
.dropbox{margin-top:8px;width:min(560px,100%);border:1px dashed var(--bst);border-radius:var(--r-card);padding:32px 24px;display:flex;flex-direction:column;align-items:center;gap:8px;background:var(--tonal);color:var(--fg-accent)}
.dropbox .b{color:var(--fg1)}.dropbox .muted{color:var(--fg3)}
.fsplit{flex:1;min-height:0;display:grid;grid-template-columns:42% 1fr}
.dcol{display:flex;flex-direction:column;min-height:0;background:var(--solid2);border-right:1px solid var(--bs)}
.dochead{display:flex;align-items:center;gap:8px;padding:6px 12px;border-bottom:1px solid var(--bs);background:var(--base);flex:none;min-width:0}
.ellip{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.zoomv{min-width:40px;text-align:center}
.docscroll{flex:1;min-height:0;overflow:auto;padding:16px}
.rcol{min-height:0;overflow:auto;padding:16px;display:flex;flex-direction:column;gap:12px;min-width:0}
.aibanner{display:flex;align-items:flex-start;gap:10px;background:linear-gradient(90deg,var(--accent-sub),rgba(17,50,238,.03));border-radius:var(--r-extra);padding:12px 14px}
.aibanner>svg{color:var(--fg-accent);flex:none;margin-top:3px}
.sec{border:1px solid var(--bs);border-radius:var(--r-extra);background:var(--base);overflow:hidden}
.sec-h{display:flex;align-items:center;gap:6px;width:100%;border:0;background:transparent;padding:10px 14px;font-weight:600;font-size:14px;text-align:left}
.sec-b{padding:0 14px 14px}.sec-b .tblwrap{border-radius:var(--r-soft)}
.clickable{cursor:pointer}
.termrow.clickable,.qarow.clickable{width:100%;border:0;background:transparent;text-align:left;border-bottom:1px solid var(--bs);border-radius:0}
.termrow.clickable:hover,.qarow.clickable:hover{background:var(--accent-sub-h)}
.termrow.on,.qarow.on{background:var(--accent-sub)!important}
.lt{text-align:left;flex:1;min-width:0}.plain{border:0;background:transparent;padding:0;cursor:pointer}
.review-item.on{outline:1px solid var(--accent)}
.terms{display:flex;flex-direction:column}
.docbody{display:flex;flex-direction:column;padding:0}
@media (max-width:1000px){.fsplit{grid-template-columns:1fr}.aipanel{display:none}}

/* Create Appeal Package flow (layout follows the appeals prototype) */
.btn.outline{border-color:var(--accent);color:var(--fg-accent);background:var(--base)}.btn.outline:hover:not(:disabled){background:var(--accent-sub-h)}
.flowbody{flex:1;min-height:0;overflow:auto}
.apcol{max-width:880px;margin:0 auto;padding:16px;display:flex;flex-direction:column;gap:12px}
.aibanner b{font-weight:600;color:var(--fg1)}
.acard{border:1px solid var(--bs);border-radius:var(--r-extra);background:var(--base)}
.acard-h{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 14px}
.acard-t{display:flex;align-items:center;gap:6px;border:0;background:transparent;font-weight:600;font-size:15px;padding:0}
.acard-t svg{color:var(--fg2)}.flipc{transform:rotate(-90deg)}
.acard-b{padding:0 14px 14px;display:flex;flex-direction:column;gap:10px}
.radios{display:grid;grid-template-columns:1fr 1fr;gap:12px}.radios label{display:flex;align-items:center;gap:8px}
.app input[type=radio]{accent-color:#1132ee;width:16px;height:16px}
.kv2{display:grid;grid-template-columns:130px 1fr 130px 1fr;gap:8px 12px;background:var(--solid2);border-radius:var(--r-soft);padding:10px 12px}
.k2{color:var(--fg3)}.v2{color:var(--fg1);min-width:0;overflow-wrap:anywhere}.span{grid-column:span 1}
.kv2 .k2.span{grid-column:1}.kv2 .v2.span{grid-column:2 / span 3}
.pillnote{background:var(--d5);border-radius:var(--r-soft);padding:2px 10px;font-size:12px}
.pillsel{height:28px;border:1px solid var(--bs);border-radius:var(--r-full);padding:0 10px;background:var(--base);font:inherit;color:var(--fg1);max-width:360px}
.plist{border:1px solid var(--bs);border-radius:var(--r-soft);overflow:hidden;background:var(--solid2)}
.prow{display:flex;align-items:center;gap:8px;padding:0 10px 0 4px;height:36px;flex-wrap:nowrap;border-bottom:1px solid var(--bs)}
.plist>div:last-child .prow{border-bottom:0}
.pname{font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.cpt{background:var(--base);border-radius:var(--r-full);padding:1px 10px;font-size:12px;white-space:nowrap;flex:none}
.pexp{padding:8px 12px 12px 44px;background:var(--base);border-bottom:1px solid var(--bs)}
.dz{display:flex;align-items:center;justify-content:center;gap:8px;border:1px dashed var(--bst);border-radius:var(--r-soft);padding:18px;background:var(--base)}
.dzi{width:32px;height:32px;border-radius:var(--r-soft);background:var(--d5);display:grid;place-items:center}
.doctabs{margin:0}.doctabs button{font-size:13px}
.doclink{color:var(--fg-accent)}
.fsplit.even{grid-template-columns:1fr 1fr}
.apleft{min-height:0;overflow:auto;padding:16px;display:flex;flex-direction:column;gap:12px;border-right:1px solid var(--bs)}
.packrow{display:flex;align-items:center;gap:8px}
.apright{min-height:0;display:flex;flex-direction:column;background:var(--solid2)}
.pvhead{padding:8px 12px 0;flex:none;background:var(--base);border-bottom:1px solid var(--bs)}.pvhead .tabs{margin-bottom:8px}
.pvbar{display:flex;align-items:center;gap:4px;padding:4px 12px;flex:none;background:var(--base);border-bottom:1px solid var(--bs)}
.pvscroll{flex:1;min-height:0;overflow:auto;padding:16px}
.apaper{background:#fff;border:1px solid var(--bs);box-shadow:0 1px 4px rgba(0,0,0,.08);padding:28px 32px;line-height:1.5;color:var(--fg1)}
.lh{text-align:center;margin-bottom:16px;line-height:1.4}
.ltxt{white-space:pre-wrap}
.ftitle{margin-bottom:12px;line-height:1.4}
.pgrid{display:grid;grid-template-columns:1fr 1fr;border:1px solid var(--bst);margin-bottom:-1px}
.pc{border:1px solid var(--bst);margin:0 -1px -1px 0;padding:3px 6px;min-height:34px}.pc.w{grid-column:1 / -1}.pc.tall{min-height:80px;margin-top:8px;border-width:1px}
.pc span{display:block;font-size:.78em;color:var(--fg3);line-height:1.2}
.fgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.fld{position:relative;display:block;border:1px solid var(--bst);border-radius:var(--r-soft);padding:17px 10px 5px;background:var(--base)}
.fld.wide{grid-column:1 / -1}
.fld span{position:absolute;top:2px;left:10px;font-size:11px;color:var(--fg3);line-height:1.4}
.fld input:focus-visible,.fld textarea:focus-visible{outline:none}
.fld input,.fld textarea{width:100%;border:0;outline:0;background:transparent;font:inherit;color:var(--fg1);resize:vertical;padding:0}
.fld:focus-within{border-color:var(--accent);box-shadow:0 0 0 1px var(--accent)}
.fld.ro{background:var(--solid2)}.fld.ro input{color:var(--fg2)}
.fld.area textarea{margin-top:2px;line-height:1.55}
.check{display:flex;flex-direction:column;gap:8px}.crow2{display:flex;align-items:center;gap:8px}
.emptyicon.ok{background:var(--t-green);color:#2a9953}

/* Contracts: Table Header, Table Group, settings popover (Design System 3.0) */
.thdr{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:8px;flex-wrap:wrap}
.thdr .tabs{margin-bottom:0}
.hact{display:flex;align-items:center;gap:6px}
.tgl{width:28px;height:28px;border:0;border-radius:var(--r-soft);background:transparent;display:grid;place-items:center;color:var(--fg2);padding:0}
.tgl:hover:not(.on){background:var(--d5)}.tgl.on{background:var(--accent-sub);color:var(--fg-accent)}
.sf{display:flex;align-items:center;justify-content:space-between;gap:8px;width:180px;height:28px;padding:0 8px;border-radius:6px;background:var(--d5);color:var(--fg2)}
.sf input{border:0;background:transparent;outline:0;font:inherit;flex:1;min-width:0;color:var(--fg1)}.sf input::placeholder{color:var(--fg3)}
.sf:focus-within{box-shadow:0 0 0 2px var(--accent)}.sf input:focus-visible{outline:none}
.popwrap{position:relative}
.pop{position:absolute;z-index:15;top:36px;right:-8px;width:360px;background:var(--base);border:1px solid var(--bs);border-radius:var(--r-card);box-shadow:0 2px 8px rgba(0,0,0,.06),0 10px 28px rgba(0,0,0,.08)}
.pop:before{content:"";position:absolute;top:-6px;right:16px;width:10px;height:10px;background:var(--base);border-left:1px solid var(--bs);border-top:1px solid var(--bs);transform:rotate(45deg)}
.pop.display{width:280px;right:0}
.prow2{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;padding:10px 16px 4px}
.prow2:first-child{padding-top:14px}
.prow2.dis{opacity:.5}
.sub2{font-size:12px;line-height:1.4;color:var(--fg3)}
.pfoot{display:flex;justify-content:space-between;align-items:center;padding:10px 16px 12px;margin-top:8px;border-top:1px solid var(--bs)}
.hist{margin:8px 16px 0;border-top:1px solid var(--bs);padding-top:8px;max-height:140px;overflow:auto;display:flex;flex-direction:column;gap:6px;font-size:12px;line-height:1.4}
.hist>div{display:flex;gap:10px}.hist .muted{min-width:84px}
.dsec{padding:12px;border-bottom:1px solid var(--bs)}.dsec.cl{border-bottom:0;max-height:300px;overflow:auto}
.dprow{display:flex;align-items:center;justify-content:space-between}
.fsel{width:140px;height:28px;border:0;border-radius:6px;background:var(--d5);padding:0 8px;font:inherit;color:var(--fg1)}
.crowc{display:flex;align-items:center;gap:8px;height:30px;padding:0 4px}
.frow{display:flex;align-items:center;gap:8px;padding:4px 0;margin-bottom:8px}
.fchip{display:inline-flex;align-items:center;gap:4px;height:28px;padding:0 6px 0 12px;border-radius:var(--r-full);background:var(--accent-sub);color:var(--fg-accent);font-weight:500}
.fchip button{border:0;background:transparent;width:20px;height:20px;border-radius:50%;display:grid;place-items:center;color:inherit;padding:0}.fchip button:hover{background:var(--d10)}
.btn.tert{border:0;background:transparent;color:var(--fg-accent)}.btn.tert:hover:not(:disabled){background:var(--accent-sub-h)}
.fmenu{left:0;right:auto;max-height:340px;overflow:auto}
.menu-h{font-size:12px;color:var(--fg3);padding:6px 12px 2px}
.gtbl{border-collapse:separate;border-spacing:0;width:100%;font-size:13px}
.gtbl th{position:sticky;top:0;z-index:2;background:var(--solid2);text-align:left;font-weight:400;color:var(--fg1);padding:0 8px;height:28px;border-bottom:1px solid var(--bs);white-space:nowrap}
.gtbl th.r,.gtbl td.r{text-align:right}
.gtbl td{padding:4px 8px;height:36px;border-bottom:1px solid var(--bs);vertical-align:middle;color:var(--fg2);background:var(--base)}
.gtbl td.b,.gtbl td .b{color:var(--fg1)}
.gtbl .sub{display:inline;margin-left:6px;font-size:12px;line-height:1.4;color:var(--fg3);font-weight:400}
.gtbl tr.grow2 td{height:28px;padding:0;background:var(--solid2)}
.ginner{position:sticky;left:0;display:flex;align-items:center;gap:12px;height:27px;padding-left:4px;width:max-content;max-width:calc(100vw - 340px)}
.gname{font-weight:500;color:var(--fg1)}.ginfo{color:var(--fg3);font-size:12px;white-space:nowrap}
.gcol{width:28px;height:28px;border:0;border-radius:50%;background:transparent;display:grid;place-items:center;color:var(--fg2);padding:0}.gcol:hover{background:var(--d5)}
.gact{display:flex;gap:4px;align-items:center}
.gbtn{width:20px;height:20px;border:0;border-radius:50%;background:transparent;display:grid;place-items:center;color:var(--fg2);padding:0}.gbtn:hover{background:var(--d10)}
.gtbl tr.drow td:first-child{border-left:6px solid var(--bs)}
.gtbl.ctbl{min-width:0}
.tp{position:relative}
.dsm{background:var(--base);border:1px solid transparent;border-radius:var(--r-card);box-shadow:0 6px 16px rgba(0,0,0,.08);display:flex;flex-direction:column;max-height:94vh;overflow:hidden}
.dsm-h{display:flex;align-items:flex-start;justify-content:space-between;min-height:48px;padding:12px 16px 12px 20px;flex:none}
.dsm-ht{display:flex;flex-direction:column;justify-content:center;min-width:0}
.dsm-title{font-size:18px;font-weight:600;line-height:normal;color:var(--fg1)}.dsm-sub{font-size:13px;line-height:1.6;color:var(--fg2)}
.app .dsm-x{width:28px;height:28px;border-radius:var(--r-full);border:0;background:transparent;display:grid;place-items:center;padding:0;color:var(--fg1);flex:none}.dsm-x:hover{background:var(--d5)}
.dsm-slot{flex:1;min-height:0;overflow:auto;border-bottom:1px solid var(--bs);padding:4px 20px 20px}
.dsm-f{display:flex;align-items:center;gap:24px;padding:16px;flex:none}.dsm-misc{flex:1;min-width:0}
.dsm-acts{flex:1;display:flex;justify-content:flex-end;gap:6px}
.app .dsm-btn{height:36px;border-radius:var(--r-full);font-weight:500;font-size:13px;line-height:1.6;padding:0 16px;display:inline-flex;align-items:center;gap:6px;white-space:nowrap}
.app .dsm-btn.tert{border:0;background:transparent;color:var(--fg-accent);padding:0 14px}.app .dsm-btn.tert:hover:not(:disabled){background:var(--accent-sub-h)}
.app .dsm-btn.sec{border:1px solid var(--accent);background:transparent;color:var(--fg-accent)}.app .dsm-btn.sec:hover:not(:disabled){background:var(--accent-sub-h)}
.app .dsm-btn.pri{border:0;background:var(--accent);color:#fff}.app .dsm-btn.pri:hover:not(:disabled){background:var(--accent-h)}
.app .dsm-btn:disabled{opacity:.4;cursor:default}
.acm{display:flex;flex-direction:column}
.seg{align-self:flex-start;display:inline-flex;gap:2px;padding:3px;background:var(--solid2);border-radius:var(--r-extra);margin:8px 0 12px}
.seg button{height:30px;padding:0 16px;border:0;border-radius:9px;background:transparent;color:var(--fg2);font-weight:500}
.app .seg button.on{background:var(--base);color:var(--fg-accent);box-shadow:0 1px 2px rgba(0,0,0,.08)}
.acm-h{font-size:18px;font-weight:600;line-height:1.3;color:var(--fg1)}
.acm-p{margin:0 0 16px;color:var(--fg2)}
.acm-f{display:flex;flex-direction:column;gap:6px;margin-bottom:16px}
.acm-sel{height:36px;border:1px solid var(--bs);border-radius:var(--r-soft);padding:0 10px;background:var(--base);font:inherit;color:var(--fg1)}
.acm-drop{border:1px dashed var(--bst);border-radius:var(--r-extra);background:#fafafa;padding:24px;display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center}
.acm-ic{width:40px;height:40px;border-radius:50%;background:var(--accent-sub-h);color:var(--fg-accent);display:grid;place-items:center;margin-bottom:6px}
.acm-dt{font-size:14px;font-weight:600;color:var(--fg1)}
.app .acm-browse{margin-top:8px;border-color:var(--accent);color:var(--fg-accent);display:inline-flex;align-items:center;gap:6px}
.acm-files{display:flex;flex-direction:column;gap:4px;margin-top:12px}
.acm-file{display:flex;align-items:center;gap:8px;height:36px;padding:0 4px 0 10px;border:1px solid var(--bs);border-radius:var(--r-soft);color:var(--fg1)}
.acm-links{display:flex;gap:24px;margin-top:14px;padding:0 8px}
.acm-links button{display:inline-flex;align-items:center;gap:8px;border:0;background:transparent;padding:4px 0;color:var(--fg1);font-weight:500}.acm-links button:hover{color:var(--fg-accent)}
.incban{display:flex;gap:12px;align-items:flex-start;text-align:left;width:100%;border:1px solid rgba(194,112,35,.35);background:rgba(194,112,35,.08);border-radius:var(--r-extra);padding:12px 16px;color:#9a5a17}
.amban{border:1px solid rgba(65,107,207,.3);background:var(--info-sub);border-radius:var(--r-extra);padding:12px 14px;display:flex;flex-direction:column;gap:8px}
.amban-h{display:flex;gap:12px;align-items:flex-start;color:var(--info)}.amban .incban-d{color:var(--fg2)}
.amrow{display:flex;align-items:center;gap:10px;background:var(--base);border:1px solid var(--bs);border-radius:var(--r-soft);padding:6px 8px 6px 10px}
.amrow.off{opacity:.6}.amrow.off .amrow-v span{text-decoration:line-through}
.amrow-l{flex:1;min-width:0;display:flex;flex-direction:column;align-items:flex-start;gap:2px;border:0;background:transparent;padding:0;text-align:left;color:var(--fg1)}
.amrow-v{display:flex;align-items:center;gap:6px;color:var(--fg2)}.amrow-v s{color:var(--fg3)}
.seg.sm{margin:0;padding:2px}.seg.sm button{height:24px;padding:0 10px;font-size:12px}
.rvt tr.chg td{background:rgba(65,107,207,.07)}
.rvt tr.missrow td{background:rgba(181,43,43,.04)}
.rvt tr.missrow:hover td{background:rgba(181,43,43,.07)}
.rvt .ecell.miss,.rvt .ddcell.miss{background:transparent;box-shadow:inset 0 0 0 1px #c27023;border-radius:var(--r-semi)}
.rvt .ecell.miss,.rvt .ddcell.miss select{color:#9a5a17;font-weight:500}
.rvp{display:flex;align-items:center}.rvp-i{flex:none;width:16px;margin-left:6px;display:grid;place-items:center;color:#b52b2b}.rvp .ecell{padding-left:4px}
.okban{display:flex;gap:12px;align-items:flex-start;border:1px solid rgba(65,107,207,.25);background:var(--info-sub);border-radius:var(--r-extra);padding:12px 16px;color:var(--info)}.okban .incban-d{color:var(--fg2)}
.incban-t{display:block;font-weight:600;font-size:14px}.incban-d{display:block;color:var(--fg2)}
.rv-sec{display:flex;flex-direction:column;gap:8px}
.rvc{border:1px solid var(--bs);border-radius:var(--r-extra);background:var(--base);flex:none}
.rvc-h{display:flex;align-items:center;gap:8px;min-height:48px;padding:8px 12px 8px 8px}
.rvc.open .rvc-h{border-bottom:0}.rvc.open .rvc-b{padding-top:0}
.rvc-tg{display:inline-flex;align-items:center;gap:6px;border:0;background:transparent;padding:4px;border-radius:var(--r-soft);color:var(--fg1)}.rvc-tg:hover{background:var(--d5)}
.rvc-b{padding:12px;display:flex;flex-direction:column;gap:12px}
.rvtbl{border:1px solid var(--bs);border-radius:var(--r-soft);overflow:auto}
.rvtbl .gtbl.rvt{width:100%}.rvt th{height:28px}.rvt td{height:36px;white-space:nowrap;vertical-align:middle}.rvt .rvp{align-items:center}
.app .ecell.plain{padding-right:8px;cursor:pointer}
.rv-procb{gap:8px}.rv-desc{color:var(--fg3);max-width:150px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.rvt th.rvt-x,.rvt td.rvt-x{width:28px;padding:0 2px}.rv-del{opacity:0;color:var(--fg3)}.rvrow:hover .rv-del,.rv-del:focus-visible{opacity:1}.rv-del:hover{color:var(--danger)}
.rvt td.rv-num{color:var(--fg1)}
.rvg-disc .ecell{min-height:24px;height:24px;padding:0 22px 0 6px;border-radius:var(--r-semi);color:var(--fg1);font-weight:500}
.rvt tr.grow2 .ginner{max-width:none}
.ddcell{position:relative;display:flex;align-items:center;height:100%;min-height:36px;cursor:pointer}
.ddcell select{appearance:none;-webkit-appearance:none;width:100%;min-width:80px;height:100%;min-height:36px;border:0;background:transparent;padding:0 24px 0 8px;font:inherit;font-size:13px;color:var(--fg2);cursor:pointer}
.ddcell:hover{background:rgba(89,89,89,.05)}.ddcell select:focus{outline:0;box-shadow:inset 0 0 0 1px var(--accent)}
.ddcell-i{position:absolute;right:6px;pointer-events:none;color:var(--fg3)}
.ddcell.miss{background:rgba(194,112,35,.12);box-shadow:inset 0 0 0 1px rgba(194,112,35,.5)}.ddcell.miss select{color:#9a5a17}.ecell.plain:hover{color:var(--fg-accent)}
.ecell.miss{background:rgba(194,112,35,.12);color:#9a5a17;box-shadow:inset 0 0 0 1px rgba(194,112,35,.5)}
.rvpg{display:flex;align-items:center;justify-content:flex-end;gap:6px;height:44px;padding:8px 12px;border-top:1px solid var(--bs)}.rvpg .muted{margin-right:14px}
.app .rvpg-n{min-width:28px;height:28px;border:0;border-radius:var(--r-full);background:transparent;color:var(--fg-accent);padding:0 4px}.app .rvpg-n.on{background:var(--accent-sub)}

.rv-h{display:flex;align-items:center;gap:8px;min-height:32px}.rv-ht{font-size:15px;font-weight:600;color:var(--fg1)}.rv-file{max-width:45%}
.rv-one{flex:none}.rv-ch .rv-file{max-width:55%}.rv-alerts{display:flex;flex-direction:column;gap:10px;padding:12px 16px 4px}.rv-alerts:empty{display:none}
.cv{display:flex;flex-direction:column;gap:12px;scroll-margin-top:12px}.cv+.cv{margin-top:16px}.cv.on .rv-one{border-color:var(--accent);box-shadow:0 0 0 1px var(--accent)}.rv-alerts{display:flex;flex-direction:column;gap:10px;padding:12px 16px 4px}.rv-alerts:empty{display:none}
.cv{display:flex;flex-direction:column;gap:12px;scroll-margin-top:12px}.cv+.cv{margin-top:16px}.cv.on .rv-one{border-color:var(--accent);box-shadow:0 0 0 1px var(--accent)}.rv-ch{gap:10px}.rv-cn{font-size:18px;color:var(--fg1)}
.rvs-h{display:flex;align-items:center;gap:8px;padding-right:16px}.app .pb-sh.rvs-tg{width:auto;flex:none}.pb-in.rvs-b{display:flex;flex-direction:column;gap:12px;padding:0 12px 16px 34px}
.rv-one .rv-f{gap:2px;font-size:13px;font-weight:500;color:#454545;line-height:1.6}.rv-one .rv-in{border-color:rgba(0,0,0,.1);border-radius:6px}.rv-one .rv-in:hover{border-color:rgba(0,0,0,.25)}.rv-one .rv-in:focus{outline:0;border-color:#1132ee}
.rv-one .pv-card{border:1px solid var(--bs);background:var(--base);border-radius:10px}
.rv-card{border:1px solid var(--bs);border-radius:var(--r-extra);padding:16px;display:flex;flex-direction:column;gap:12px;background:var(--base)}
.rv-f{display:flex;flex-direction:column;gap:4px;color:var(--fg3);font-size:12px}.rv-f.miss{color:#9a5a17}
.rv-in{height:36px;border:1px solid var(--bs);border-radius:var(--r-soft);padding:0 10px;font:inherit;font-size:13px;color:var(--fg1);background:var(--base)}
.rv-in:focus{outline:2px solid var(--accent);outline-offset:-1px}
.rv-f.miss .rv-in{border-color:rgba(194,112,35,.7);background:rgba(194,112,35,.08)}
.rv-2{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.rv-facs{display:flex;align-items:center;gap:6px;flex-wrap:wrap}.rv-facs .chip{margin-left:0}
.rv-tbl{max-height:none}.gtbl.rvt{min-width:0}
.rvt td,.rvt th{vertical-align:middle;padding-left:6px;padding-right:6px}.rvt td.rv-proc{cursor:pointer}.rv-proc-i{display:flex;align-items:center;gap:8px}
.rv-svc{display:block;line-height:1.3;max-width:84px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.rv-cell{width:62px;min-width:0;height:28px;border:1px solid var(--bs);border-radius:var(--r-semi);padding:0 8px;font:inherit;font-size:13px;background:var(--base);color:var(--fg1)}
.rv-cell.r{text-align:right;width:58px}.rv-cell.r.mono{width:66px}.rvt input.rv-cell.miss[placeholder="CPT"]{width:64px}.rv-cell.miss{border-color:rgba(194,112,35,.8);background:#fbf1b4;color:#9a5a17}.rv-cell.miss::placeholder{color:#9a5a17}
.rvt tr.warnrow td{background:rgba(194,112,35,.05)}.rvt td.misscell{background:rgba(194,112,35,.12)!important}
.rvt tr.active td{background:var(--accent-sub)!important}
.mono{font-family:'Geist Mono',ui-monospace,monospace}
.pv-needs{display:inline-flex;align-items:center;gap:6px;color:#9a5a17;font-weight:500}
.pv-card{border:1px solid var(--bs);border-radius:var(--r-soft);padding:14px;background:#fcfcfc;display:flex;flex-direction:column;gap:6px}
.pv-card.pv2{background:var(--base);padding:16px;gap:12px}
.pv2-top{display:flex;align-items:flex-start;gap:12px}.pv2-ttl{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.pv2-eye{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--fg3);font-weight:500}.pv2-dot{width:3px;height:3px;border-radius:50%;background:var(--fg3)}
.pv2-name{display:flex;align-items:center;gap:6px;font-size:15px;font-weight:600;color:var(--fg1);line-height:1.35}
.pv2-act{display:flex;align-items:center;gap:2px;flex:none}.pv2-act .srcchip{margin-right:6px}
.pv2-rule{display:grid;grid-template-columns:max-content 1fr;row-gap:8px;column-gap:12px;align-items:baseline;padding:12px;border-radius:var(--r-soft);background:var(--solid2)}
.pv2-k{display:inline-flex;align-items:center;gap:6px;white-space:nowrap;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:.04em}
.pv2-k.eff{color:var(--fg2)}.pv2-k.if{color:#6b4fd0}.pv2-k.then{color:#2a7d4b}.pv2-k svg{position:relative;top:2px}
.pv2-v{color:var(--fg1);line-height:1.5}
.pv2-math{border:0;background:#f1f3fe;border-radius:var(--r-soft);padding:12px 14px;display:flex;flex-direction:column;gap:8px}
.pv2-mh{font-size:13px;font-weight:600;color:var(--fg2)}
.pv2-math .pv-lead{font-size:13px;color:var(--fg2)}
.pv2-f{font-family:'Source Serif 4',Georgia,serif;font-size:17px;color:var(--fg1);display:flex;flex-wrap:wrap;align-items:baseline;gap:8px;padding:6px 0}.pv2-f sup{font-size:.7em;margin-left:2px}
.pv2-fl{color:var(--fg2)}.pv2-eq{color:var(--fg3)}
.pv2-w{display:flex;flex-wrap:wrap;gap:6px}.pv2-var{display:inline-flex;gap:6px;align-items:baseline;background:var(--base);border-radius:var(--r-semi);padding:3px 8px;font-size:12px}
.pv2-nomath{display:flex;align-items:center;gap:6px;color:var(--fg3);font-size:12px}
.pv-card.focus{border-color:var(--accent);box-shadow:0 0 0 1px var(--accent)}
.pv-ai{color:#5b6cf0}.pv-ai.on{background:var(--accent-sub);box-shadow:inset 0 0 0 1px var(--accent)}
.pv-mathwrap{display:flex;flex-direction:column;gap:8px;margin-top:6px}
.pv-info{color:var(--fg2)}
.tp-wrap{position:relative;display:inline-flex;align-items:center;outline:none}
.tp-wrap:focus-visible .pv-term,.tp-wrap:focus-visible .pv-info{outline:2px solid var(--accent);border-radius:3px}
.tpop{display:none;position:absolute;z-index:40;width:300px;background:var(--base);border:1px solid var(--bs);border-radius:var(--r-extra);box-shadow:0 8px 24px rgba(0,0,0,.12);padding:14px 16px;flex-direction:column;gap:8px;font:13px/1.5 'Geist',sans-serif;color:var(--fg1);font-weight:400;white-space:normal;text-align:left;cursor:default}
.tpop.up{bottom:calc(100% + 8px);left:-12px}.tpop.down{top:calc(100% + 10px);left:-16px}.tpop.wide{width:380px}
.tp-wrap:hover>.tpop,.tp-wrap:focus-within>.tpop{display:flex}
.tpop-h{display:flex;align-items:center;justify-content:space-between;gap:8px;padding-bottom:8px;border-bottom:1px solid var(--bs)}
.tpop-sym{font-family:'Source Serif 4',Georgia,serif;font-size:14px;background:var(--solid2);border-radius:var(--r-semi);padding:1px 8px;color:var(--fg1)}
.tpop-d{color:var(--fg2)}.tpop-v{color:var(--fg1);border-top:1px solid var(--bs);padding-top:8px}
.tpop-k{font-size:12px;color:var(--fg3)}.tpop-k.sep{border-top:1px solid var(--bs);padding-top:8px}
.tpop-calc{font-family:'Source Serif 4',Georgia,serif;font-size:15px;background:#fafafa;border:1px solid var(--bs);border-radius:var(--r-soft);padding:8px 12px;color:var(--fg1)}
.pvai{width:340px;flex:none;border-left:1px solid var(--bs);display:flex;flex-direction:column;min-height:0;background:var(--base)}
.pvai-h{display:flex;align-items:center;gap:8px;height:48px;padding:0 8px 0 16px;border-bottom:1px solid var(--bs)}
.pvai-s{flex:1;min-height:0;overflow:auto;padding:16px}.pvai .aihello{display:flex;flex-direction:column;align-items:center;gap:6px;padding-top:40px;text-align:center}
.pvai-chip{display:inline-flex;align-items:center;gap:6px;max-width:100%;border:1px solid var(--bs);border-radius:var(--r-full);padding:4px 12px;font-size:12px;color:var(--fg1);background:var(--base);margin-top:8px}
.pvai .aichat{display:flex;flex-direction:column;gap:8px}.pvai .aimsg.err span{color:var(--danger)}
.pvai-qs{display:flex;flex-direction:column;gap:6px;margin:0 12px 10px;padding:10px;border:1px solid var(--bs);border-radius:var(--r-extra)}
.pvai-qs button{border:0;background:var(--solid2);border-radius:var(--r-soft);padding:8px 10px;text-align:left;color:var(--fg1)}.pvai-qs button:hover:not(:disabled){background:var(--accent-sub-h)}
.pvai-in{margin:0 12px 12px;display:flex;align-items:center;gap:8px;border:1px solid var(--bs);border-radius:var(--r-extra);padding:6px 6px 6px 12px}.pvai-in input{flex:1;min-width:0;border:0;outline:0;font:inherit;background:transparent}.app .pvai-in input:focus-visible{outline:none}.pvai-in:focus-within{border-color:var(--accent)}.app .pvai-in .send{width:28px;height:28px;border-radius:50%;border:0;background:var(--accent);color:#fff;display:grid;place-items:center;padding:0}.pvai-in .send:disabled{opacity:.4}
.pv-top{display:flex;align-items:center;gap:6px}.pv-title{font-size:15px;font-weight:600;color:var(--fg1);display:flex;align-items:center;gap:6px}
.pv-edit{display:flex;flex-direction:column;gap:8px}
.pv-mt{display:inline-flex;align-items:center;gap:6px;border:0;background:transparent;padding:4px 0;font-weight:500;color:var(--fg1);align-self:flex-start}
.pv-lead{color:var(--fg1);font-size:14px}.pv-term{border-bottom:1px dotted var(--fg3)}
.pv-math{border:1px solid var(--bs);border-radius:var(--r-extra);background:#fafafa;padding:14px 18px;font-family:'Source Serif 4',Georgia,serif;font-size:17px;color:var(--fg1);display:flex;flex-direction:column;gap:10px}
.pv-w{display:flex;align-items:center;gap:10px;border-left:2px solid var(--bs);padding-left:12px}.pv-wh{font-family:'Geist',sans-serif;font-size:12px;color:var(--fg2);border:1px solid var(--bs);border-radius:var(--r-semi);padding:1px 8px;background:var(--base)}
.pv-nomath{padding-top:4px}.pv-removed{padding:4px 2px}
.cf-list{display:flex;flex-direction:column;gap:6px;margin-bottom:12px}.cf-row{display:flex;align-items:flex-start;gap:10px;border:1px solid var(--bs);border-radius:var(--r-soft);padding:8px 10px;cursor:pointer}.cf-row.off{opacity:.55}.cf-row input{margin-top:3px}.cf-sub{display:block}
.acml{display:flex;flex-direction:column;align-items:flex-start;text-align:left;padding-top:4px}
.acml .acm-p{max-width:460px}
.acml-bar{width:100%;height:6px;border-radius:3px;background:var(--solid2);overflow:hidden;margin:4px 0 16px}.acml-bar span{display:block;height:100%;background:var(--accent);transition:width .6s ease}
.acml-list{width:100%;border:1px solid var(--bs);border-radius:var(--r-extra);overflow:hidden;text-align:left}
.acml-row{display:flex;align-items:center;gap:12px;height:44px;padding:0 16px;background:#fafafa;color:var(--fg3)}.acml-row+.acml-row{border-top:1px solid var(--bs)}
.acml-row.cur{color:var(--fg1);background:var(--base)}.acml-row.done{color:var(--fg1)}
.flowhost{height:100%;min-height:0;display:flex;flex-direction:column}.flowhost.hide{display:none}
.acml-row.two{height:auto;min-height:52px;padding:8px 16px}.acml-tx{display:flex;flex-direction:column;min-width:0;line-height:1.4}
.acml-sp{color:var(--accent)}.acml-ok{color:#2a9953}.acml-wait{color:var(--fg3)}.acml-done{font-size:12px;color:#2a9953;font-weight:500}

.gtbl.ctbl td.ec{padding:0}
.colrs{position:absolute;top:0;right:-3px;width:7px;height:100%;cursor:col-resize;z-index:3}
.colrs::after{content:"";position:absolute;top:6px;bottom:6px;left:3px;width:1px;background:var(--bst);opacity:0}
th:hover .colrs::after,.colrs:hover::after{opacity:1}.colrs:hover::after{background:var(--accent);width:2px;left:2px}
body.colrs-drag,body.colrs-drag *{cursor:col-resize!important;user-select:none!important}
.gtbl.rsz td,.gtbl.rsz th{overflow:hidden;text-overflow:ellipsis}.gtbl.rsz .ctwrap{min-width:0}
.ctwrap{white-space:normal;line-height:1.4;min-width:85px}.rvu-ver{display:inline-flex;align-items:center;gap:8px;margin-left:8px}
.rvu-meta{display:flex;align-items:flex-start;gap:8px;color:var(--fg2);font-size:12px;line-height:1.5;margin:0 0 8px}.rvu-meta svg{flex:none;margin-top:2px;color:var(--fg3)}
.gtbl.rvut{min-width:0}
.gtbl th:last-child>.colrs{right:0}
.logo{display:flex;align-items:center;height:48px;padding:0;color:var(--fg1);flex:none}
.snav-top{list-style:none;margin:0 0 6px;padding:0;display:flex;flex-direction:column;gap:2px}
.shead.snav-ti{padding:0 8px;border-radius:var(--r-soft);height:30px}
.shead.snav-ti:hover{background:var(--d5)}
.shead.snav-ti.on{background:var(--accent-sub);color:var(--fg-accent)}
.shead.snav-ti>span:not(.snav-badge){flex:1;min-width:0}
.shead.snav-ti .snav-badge{flex:0 0 auto;min-width:20px;height:18px;padding:0 6px;border-radius:9px;background:#b3261e;color:#fff;font-size:11px;font-weight:600;display:inline-grid;place-items:center}
.snav-sub{list-style:none;margin:-4px 0 8px 22px;padding:0 0 0 10px;border-left:1px solid var(--bs)}
.snav-th{display:flex;align-items:center;gap:8px;width:100%;height:28px;padding:0 8px;border:0;border-radius:var(--r-soft);background:transparent;font:inherit;font-size:13px;color:var(--fg2);cursor:pointer;text-align:left}
.snav-th:hover{background:var(--d5)}
.snav-th.on{background:var(--accent-sub);color:var(--fg-accent)}
.snav-th span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.shell.navoff{grid-template-columns:60px minmax(0,1fr)}
.rail{display:none}
.navoff .rail{display:flex;flex-direction:column;align-items:center;min-height:0;padding:10px 0 10px}
.rail-logo{flex:none;width:40px;height:40px;display:grid;place-items:center;border:0;background:transparent;border-radius:10px;color:var(--fg1);cursor:pointer;margin-bottom:6px}
.rail-logo:hover{background:var(--d5)}
.rail-scroll{flex:1;min-height:0;width:100%;overflow-y:auto;overflow-x:hidden;display:flex;flex-direction:column;align-items:center;scrollbar-width:none}
.rail-scroll::-webkit-scrollbar{display:none}
.rail ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;align-items:center;gap:2px}
.rail-g{display:flex;flex-direction:column;align-items:center;gap:2px;width:100%}
.rail-div{width:28px;height:1px;background:var(--bst);margin:12px 0 8px}
.rail-gh{width:40px;height:30px;display:grid;place-items:center;color:var(--fg3);opacity:.7}
.rail-i{position:relative;width:40px;height:40px;display:grid;place-items:center;border:0;border-radius:10px;background:transparent;color:var(--fg2);cursor:pointer;transition:background-color .12s,color .12s}
.rail-i:hover{background:var(--d5);color:var(--fg1)}
.rail-i.on{background:var(--accent-sub);color:var(--fg-accent)}
.rail-i:focus-visible,.rail-logo:focus-visible{outline:2px solid var(--accent);outline-offset:1px}
.rail-dot{position:absolute;top:6px;right:5px;width:9px;height:9px;border-radius:50%;box-shadow:0 0 0 2px var(--tonal)}
.rail-dot.peach{background:#DACBC9}.rail-dot.blue{background:#B9C1F3}
.rail-badge{position:absolute;top:3px;right:1px;min-width:16px;height:16px;padding:0 4px;border-radius:8px;background:#b3261e;color:#fff;font-size:10px;font-weight:600;display:grid;place-items:center;box-shadow:0 0 0 2px var(--tonal)}
.rail-foot{flex:none;display:flex;flex-direction:column;align-items:center;gap:8px;padding-top:8px}
.rail-i.imp{background:var(--imp-bg);color:var(--fg1)}
.rail-tip{position:fixed;left:62px;transform:translateY(-50%);white-space:nowrap;padding:4px 8px;border-radius:6px;background:#141414;color:#e5e5e5;font-size:12px;font-weight:500;pointer-events:none;z-index:60;box-shadow:0 4px 12px rgba(0,0,0,.18)}
.navoff .sidecol{display:none}
.gsearch{cursor:pointer;border:0;font:inherit}
.aitab.icononly{padding:0 6px}
.ctbl th.ctx,.ctbl td.ctx{width:22px;padding:0 0 0 2px}.gtbl.ctbl th.sel,.gtbl.ctbl td.sel{width:28px;min-width:28px;padding:0 4px}.ctbl .gcol{width:22px}
.ctbl tr.ctrow{cursor:pointer}.ctbl tr.ctrow:hover td{background:var(--accent-sub-h)}.ctbl tr.ctrow.open td{background:#f1f3fe;border-bottom:1px solid var(--bs)}
.ctbl tr.ctdet>td{padding:12px 8px 16px 12px;background:#f1f3fe;height:auto}
.ctdet-b{display:flex;flex-direction:column;gap:8px;width:0;min-width:100%}
.ctdet-sum{display:flex;flex-wrap:wrap;align-items:center;gap:8px;color:var(--fg1);padding:4px 0}
.ctdet-top{display:flex;align-items:center}
.rvt tr.rv-link{cursor:pointer}.rvt tr.rv-link:hover td{background:rgba(89,89,89,.03)}.rvt tr.active td{background:rgba(17,50,238,.05)}
.sel-in{height:30px;border:1px solid #1132ee;border-radius:6px;padding:0 6px;font:inherit;font-size:13px;max-width:150px;background:var(--base)}
.ctdet .rt-ed .ecell .muted{font-family:"Geist",sans-serif;font-size:12px}.ctdet .rt-ed .ecell{font-family:"Geist Mono",monospace}
.ctdet .gtbl.ctnest tr>th:first-child,.ctdet .gtbl.ctnest tr>td:first-child{padding-left:16px}.ctdet .gtbl.ctnest tr>th:last-child,.ctdet .gtbl.ctnest tr>td:last-child{padding-right:16px}.ctdet .gtbl.ctnest th.sel,.ctdet .gtbl.ctnest td.sel{width:44px;padding-right:4px}.ctdet .gtbl.ctnest td.ctd-desc{max-width:112px;width:112px;white-space:nowrap}.ctdet td.ctd-desc .ecell{max-width:100%;overflow:hidden}.ctd-tx{display:block;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ctdet .ctnest.ratet th{white-space:normal;line-height:1.25}.ctdet .ctnest.ratet td:nth-child(6){white-space:nowrap;max-width:104px}.ctdet .ctnest.ratet td:nth-child(4){white-space:nowrap;max-width:104px}.ctdet .ctnest.ratet td:nth-child(5){white-space:nowrap;max-width:84px}.ctdet .ctnest.ratet td:nth-child(7){white-space:nowrap;max-width:92px}.ctdet .ctnest.ratet td:is(:nth-child(4),:nth-child(5),:nth-child(7)) .ecell{max-width:100%;overflow:hidden}.ctdet .ctnest.ratet td:is(:nth-child(4),:nth-child(5),:nth-child(7)) .ecell>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:block;min-width:0}.ctdet .ctnest.ratet td:nth-child(6) .ecell{max-width:100%;overflow:hidden}.ctdet .ctnest.ratet td:nth-child(6) .ecell>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:block;min-width:0}
.ctprov tr[draggable=true] .rl-pri.drag,.rlt tr[draggable=true] .rl-pri.drag{cursor:grab}.rlt tr.dragging td{opacity:.45}.rlt tr.dropto td{box-shadow:inset 0 2px 0 var(--accent)}.pri-in{width:48px;height:24px;border:1px solid #1132ee;border-radius:var(--r-full);padding:0 8px;font:12px "Geist Mono",monospace;text-align:center;outline:0}.ctprov tr.dragging td{opacity:.45}.ctprov tr.dropto td{box-shadow:inset 0 2px 0 var(--accent)}
.ct-pend{display:flex;align-items:center;gap:10px;margin:0 0 10px;padding:10px 12px;border-radius:10px;background:#fdf5e7;border:1px solid rgba(194,112,35,.3);font-size:13px;color:var(--fg1)}
.app .ctdet-tg{border:0;background:transparent;padding:0;text-align:left;cursor:pointer;align-self:flex-start}
.eff{display:flex;align-items:center;flex-wrap:wrap;gap:8px;font-size:13px}.eff-k{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:600;color:var(--fg2);min-width:84px}
.eff input[type=date]{height:30px;border:1px solid var(--bs);border-radius:6px;padding:0 8px;font:inherit;font-size:13px;color:var(--fg1);background:var(--base)}.eff input[type=date]:focus{outline:0;border-color:#1132ee}
.eff.err input[type=date]{border-color:#b52b2b}.eff-e{color:#b52b2b;font-size:12px}
.rl-effc{display:inline-flex;align-items:center;gap:2px}.rlt td.rl-eff{min-width:220px}
.ctbl td.rowact-td,.ctnest td.rowact-td{position:relative}
.ctnest tr:hover .rowact,.ctnest tr:focus-within .rowact{display:inline-flex}
.rowact{position:absolute;right:4px;top:50%;transform:translateY(-50%);display:none;align-items:center;gap:2px;padding:2px;border-radius:8px;background:var(--base);box-shadow:0 1px 4px rgba(0,0,0,.12);border:1px solid var(--bs);z-index:4}
.ctrow:hover .rowact,.ctrow:focus-within .rowact,.rowact.on{display:inline-flex}
.app .rowact-b{width:28px;height:28px;border:0;border-radius:6px;background:transparent;display:grid;place-items:center;padding:0;color:var(--fg2)}.app .rowact-b:hover{background:var(--accent-sub-h);color:var(--fg-accent)}
.rowact-menu{position:absolute;right:0;top:calc(100% + 4px);min-width:200px;background:var(--base);border:1px solid var(--bs);border-radius:8px;box-shadow:0 6px 20px rgba(0,0,0,.12);padding:4px 0;z-index:20}
.app .rowact-menu button{display:flex;align-items:center;gap:10px;width:100%;padding:8px 12px;border:0;background:transparent;text-align:left;color:var(--fg1);white-space:nowrap}.app .rowact-menu button:hover{background:rgba(89,89,89,.05)}
.bab.inline{position:static;transform:none;align-self:flex-start;margin-top:-2px}
.ctnest tr.on td{background:var(--accent-sub-h)}.ctnest td,.ctnest th{padding-left:6px;padding-right:6px}.ctnest td.ctd-desc{white-space:normal;max-width:120px;line-height:1.35}.ctnest td.r.mono{white-space:nowrap}.ctdet-h .dsbtn{font-weight:500}
.ctdet-h{font-weight:600;color:var(--fg1);display:flex;align-items:center;gap:6px;margin-top:4px}
.ctdet-t{border:1px solid var(--bs);border-radius:var(--r-soft);overflow:auto;background:var(--base)}
.gtbl.ctnest{min-width:0;width:100%;table-layout:auto}.ctnest td,.ctnest th{white-space:normal}.ctnest td{background:var(--base);color:var(--fg2)}.ctnest td.ctdet-wrap{white-space:normal;color:var(--fg1)}
.vtip{position:relative;display:inline-flex;cursor:help;outline:none}
.vtip:hover::after,.vtip:focus::after{content:attr(data-tip);position:absolute;left:0;top:28px;z-index:30;width:300px;padding:8px 10px;background:#141414;color:#e5e5e5;border-radius:var(--r-soft);font-size:12px;line-height:1.5;white-space:pre-line;box-shadow:0 6px 20px rgba(0,0,0,.25)}
.vtip:focus-visible{outline:2px solid var(--accent);border-radius:var(--r-soft)}
.ctnum{display:block;padding:0 0 0 4px}.ctver{display:block;padding:0 8px}.rvt .rv-desc{display:none}.rvt.wide .rv-desc{display:inline}
.ctbl .ecell.dt{padding-right:18px}.ctbl .ecell.dt .ecell-i{right:2px}
.ctype{gap:4px;padding:4px}.ecell.lock{padding-right:6px}.ecell.lock .ecell-i{background:inherit}.ctype .chip{margin-left:0}
.ecell .ctpay{padding:0}.ecell:has(.ctpay){padding-top:4px;padding-bottom:4px}
.ecell{position:relative;display:flex;align-items:center;gap:8px;width:100%;min-height:36px;height:100%;padding:8px 24px 8px 8px;border:0;background:transparent;text-align:left;color:var(--fg2);font:inherit;line-height:1.6}
td.r .ecell{justify-content:flex-end}
.app button.ecell{color:var(--fg2)}
.ecell-i{position:absolute;right:5px;top:50%;transform:translateY(-50%);color:var(--fg3);opacity:0}
.ecell:hover{background:rgba(89,89,89,.05)}.ecell:hover .ecell-i{opacity:1}
.ecell.lock{color:var(--fg-dis)}
.ecell.on{padding:0;box-shadow:inset 0 0 0 1px var(--accent);background:var(--base)}
.ecell.on input{width:100%;min-height:36px;height:100%;border:0;outline:0;background:transparent;padding:7px 27px 7px 7px;font:inherit;color:var(--fg2)}
.ecell.err{box-shadow:inset 0 0 0 1px var(--danger)}
.ecw{position:relative;display:block;width:100%;min-width:0}
.ecw.on>.ecell,.ecw.on>.rl-pri{visibility:hidden}
.ecw-in{position:absolute;inset:0;width:100%;height:100%;min-height:0;box-sizing:border-box;margin:0;padding:0 8px;border:1px solid #1132ee;border-radius:6px;background:var(--base);font:inherit;font-size:13px;color:var(--fg1);outline:0;box-shadow:0 0 0 3px rgba(17,50,238,.12);z-index:2}
.ecw-in.r{text-align:right}textarea.ecw-in.wrap{resize:none;padding:6px 8px;line-height:1.45;overflow:hidden}select.ecw-in{padding-right:4px;cursor:pointer}input.ecw-in[type=date]{padding-right:4px}
.ecw.err .ecw-in{border-color:#b52b2b;box-shadow:0 0 0 3px rgba(181,43,43,.12)}
.ecw.pri{display:inline-block;width:auto}.ecw.pri .ecw-in{border-radius:var(--r-full);text-align:center;padding:0 4px}
.app .ecell.num{justify-content:flex-end;font-variant-numeric:tabular-nums}
.ecell.sel>span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
/* Spreadsheet Table Cell, Design System 3.0 (node 5832:130315).
   Enabled: 36px, 8px left / 28px right (icon slot), Geist 13/1.6, fg/primary, no icon.
   Hover: bg/state/base/hover, fg/secondary, icon 14px at 6px from the edge (edit, calendar, chevron or lock).
   Selected (keyboard focus): accent/a5 background with the icon. Focus (editing): 1px border/accent/strong, square, 7px / 27px.
   Error: 1px border/semantic/strong/danger with the error icon at 5px; Error Hover adds the hover background.
   Numerical: right aligned, the icon moves to the left (28px left / 8px right). */
.ctdet .gtbl.ctnest td.ec{padding-left:0;padding-right:0}.ctbl.gtbl>tbody>tr.ctrow>td.ec:not(:has(.ctype)){max-width:108px}.ctdet .gtbl.ctnest tr>td.ec:first-child{padding-left:8px}
.app .ecw>.ecell{display:flex;align-items:center;gap:8px;width:100%;min-height:36px;height:100%;padding:8px 28px 8px 8px;border:0;border-radius:0;background:transparent;box-shadow:none;text-align:left;font:inherit;font-size:13px;line-height:20px;font-weight:400;color:#1f1f1f;cursor:pointer}
.app .ecw>.ecell .ecell-i{position:absolute;right:6px;left:auto;top:50%;transform:translateY(-50%);width:14px;height:14px;color:#737373;opacity:0;display:block;background:none}
.app .ecw>.ecell:hover{background:rgba(89,89,89,.05);color:#454545}
.app .ecw>.ecell:hover .ecell-i,.app .ecw>.ecell:focus-visible .ecell-i{opacity:1}
.app .ecw>.ecell:focus-visible{outline:0;background:rgba(17,50,238,.05);color:#454545}
.app .ecw>.ecell:focus-visible:hover{background:rgba(17,50,238,.08)}
.app .ecw>.ecell.num{justify-content:flex-end;padding:8px 8px 8px 28px;font-variant-numeric:tabular-nums}
.app .ecw>.ecell.num .ecell-i{left:6px;right:auto}
.app .ecw>.ecell.miss{box-shadow:inset 0 0 0 1px #b52b2b;background:transparent;color:#454545;padding-right:28px}
.app .ecw>.ecell.miss .ecell-i{display:none}
.app .ecw>.ecell.miss::after{content:"";position:absolute;right:5px;top:50%;transform:translateY(-50%);width:14px;height:14px;background:no-repeat center/14px url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23b52b2b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='10'/%3E%3Cline x1='12' y1='8' x2='12' y2='12'/%3E%3Cline x1='12' y1='16' x2='12.01' y2='16'/%3E%3C/svg%3E")}
.app .ecw>.ecell.miss.num::after{right:auto;left:5px}
.app .ecw>.ecell.miss:hover{background:rgba(89,89,89,.05)}
.app .ecell.lock{color:#737373}
.app .ecw-in{border:1px solid #1132ee;border-radius:0;box-shadow:none;padding:0 27px 0 7px;color:#454545;font-size:13px;line-height:1.6;background:var(--base)}
.app .ecw-in.r{padding:0 7px 0 27px;text-align:right}
.app select.ecw-in.sel{appearance:none;-webkit-appearance:none;background:var(--base);cursor:pointer}
.app .ecw-in:focus,.app .ecw-in:focus-visible{outline:none}
.app .ecw>.ecw-in{position:absolute;inset:0;left:0;top:0;width:100%;max-width:none;min-width:0;height:100%;margin:0;box-sizing:border-box}
.cb-menu{z-index:200;max-height:256px;overflow:auto;background:var(--base);border:1px solid rgba(0,0,0,.1);border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,.12);padding:4px}
.cb-opt{display:flex;align-items:center;gap:10px;min-height:36px;padding:0 10px;border-radius:6px;font-size:13px;color:#1f1f1f;cursor:pointer}
.cb-opt.hi{background:rgba(89,89,89,.05)}.cb-opt.cur{background:rgba(17,50,238,.05)}.cb-opt.cur.hi{background:rgba(17,50,238,.08)}
.cb-opt .mono{flex:none;min-width:48px}.cb-l{flex:1;min-width:0;color:#454545;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cb-ck{flex:none;color:#1132ee}
.cb-opt.add{color:#1132ee;border-top:1px solid rgba(0,0,0,.06);border-radius:0 0 6px 6px;margin-top:2px}.cb-empty{padding:10px;color:#737373;font-size:13px}
.ecw-chev{position:absolute;right:5px;top:50%;transform:translateY(-50%);color:#1132ee;z-index:3;pointer-events:none}
.app .ecw.err .ecw-in{border-color:#b52b2b;box-shadow:none}
.ecw-erri{position:absolute;right:5px;top:50%;transform:translateY(-50%);color:#b52b2b;z-index:3;pointer-events:none}
.ecw.err:has(.ecw-in.r) .ecw-erri{right:auto;left:5px}
.app textarea.ecw-in.wrap{padding:7px 27px 7px 7px}
.app .ecw.pri .ecw-in{border-radius:var(--r-full);padding:0 4px;text-align:center}
.rvu-acts{display:flex;align-items:center;gap:8px}.rvut td.rowact-td{position:relative}.rvu-payer{display:block;max-width:112px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.rvut thead th{white-space:nowrap;vertical-align:middle;height:36px}.rvut td.ec{max-width:130px}.rvut td:last-child .nowrap{display:block;max-width:88px;overflow:hidden;text-overflow:ellipsis}.rvut td.ec:has(.sel){max-width:128px}.rvut td.ec .ecell>.chip{overflow:visible;display:inline-flex}.app .ecw>.ecell:has(>.chip){padding-top:6px;padding-bottom:6px}.rvut td.ec:has(.sel) .ecell:has(.chip){padding-right:24px}.rvut tbody td{color:#1f1f1f}.rvut .rvu-payer{color:#1f1f1f}.rvut td.ec .ecell{max-width:100%;overflow:hidden}.rvut td.ec .ecell>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0;display:block}.rvut th.rvu-desc-h{width:100%}.rvut td.rvu-desc{max-width:0;width:100%;min-width:120px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.rvut td.rvu-desc .ecw,.rvut td.rvu-desc .ecell{max-width:100%;min-width:0}.rvut td.rvu-desc.ec{max-width:0}.rvut tr:hover .rowact,.rvut tr:focus-within .rowact{display:inline-flex}.rvut tr.rvu-new td{background:rgba(17,50,238,.03)}.rvut td.ec{padding:0}.app .rvut td.ec .ecw>.ecell{min-height:35px;padding-top:7px;padding-bottom:7px}.app .rvut td.ec .ecw>.ecell:has(>.chip){padding-top:5px;padding-bottom:5px}
.ecell-err{position:absolute;left:0;top:100%;z-index:3;margin-top:2px;background:var(--base);color:var(--danger);font-size:12px;line-height:1.4;padding:2px 6px;border-radius:var(--r-semi);box-shadow:0 2px 8px rgba(0,0,0,.12);white-space:nowrap}
.bab{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);z-index:12;display:flex;align-items:center;gap:8px;background:var(--base);border:1px solid rgba(65,107,207,.2);border-radius:var(--r-extra);padding:4px 8px 4px 4px;box-shadow:0 6px 16px rgba(0,0,0,.08)}
.bab-sel{display:flex;align-items:center;gap:2px;padding:2px}
.bab-n{width:28px;height:28px;border-radius:6px;background:#141414;color:#e5e5e5;display:grid;place-items:center;font-weight:500;line-height:1.6}
.bab .bab-desel{height:28px;padding:0 12px;border:0;background:transparent;border-radius:var(--r-full);color:var(--danger);font-weight:500}.bab .bab-desel:hover{background:var(--danger-sub)}
.bab-div{width:1px;align-self:stretch;background:var(--d10)}
.bab-data{display:flex;gap:4px}.bab-data button{display:flex;align-items:center;gap:4px;height:28px;padding:0 14px;border:1px solid var(--bs);background:var(--base);border-radius:var(--r-full);color:var(--fg1);font-weight:500}.bab-data button:hover{background:var(--solid2)}
.bab-ic{display:flex;gap:2px}.bab-ic button{width:28px;height:28px;display:grid;place-items:center;border:0;background:transparent;border-radius:var(--r-full);color:var(--fg1);padding:0}.bab-ic button:hover{background:var(--d5)}
.ctpay{display:flex;flex-direction:column;align-items:flex-start;gap:4px;padding:4px 0}.ctpay .row{gap:4px}.ctpay .chip{margin-left:0}
.gtbl tr.drow:hover td{background:var(--accent-sub-h)}.gtbl tr.drow.active td{background:var(--accent-sub)}
.mt4{margin-top:4px}

/* rows: one line, 36px, scroll sideways instead of wrapping (DS Table Row, Compact) */
.tbl th,.tbl td,.gtbl th,.gtbl td{white-space:nowrap}
.tbl.answer td{white-space:normal;height:auto;padding:8px}
.tbl,.gtbl{min-width:max-content}
.tbl td,.gtbl td{height:36px;padding-top:0;padding-bottom:0;line-height:20px}
.tbl th,.gtbl th{line-height:20px}
.gtbl tr.grow2 td{height:27px;line-height:20px}
.tbl td .chip,.gtbl td .chip{vertical-align:middle}

/* Contracts toolbar as icon buttons, table fills the container */
.canvas.pdc{display:flex;flex-direction:column}
.pd{flex:1;min-height:0;grid-template-rows:minmax(0,1fr)}
.pd-main{overflow:auto;display:flex;flex-direction:column;min-height:0}
.pd-main>.page{flex:none}
.pd-main>.fillpage{flex:1;min-height:0;display:flex;flex-direction:column;padding-bottom:16px}
.tblwrap.fill{flex:1;min-height:120px;max-height:none}
.pop.searchpop{width:260px;right:-4px;padding:8px}
.sf.wide{width:100%}

/* merged Table Configuration popover (DS: 280px, grouping slot, drill-in menu items) */
.pop.settings{width:280px;right:-8px}
.cfg-s{padding:12px;border-bottom:1px solid var(--bs)}
.cfg-m{padding:12px 2px}
.mi{display:flex;align-items:flex-start;gap:8px;width:100%;min-height:36px;padding:6px 8px 6px 10px;border:0;background:transparent;border-radius:var(--r-soft);text-align:left;line-height:1.6}
.mi:hover{background:var(--d5)}
.mi-t{flex:1;display:flex;flex-direction:column;padding-top:1.5px;min-width:0}.mi-s{color:var(--fg3)}
.mi svg{color:var(--fg2);flex:none;margin-top:2px}
.cfg-h{display:flex;align-items:center;gap:4px;padding:8px 12px 8px 8px;border-bottom:1px solid var(--bs)}
.cfg-b{padding:8px 12px;max-height:300px;overflow:auto}
.cfg-b.rules{padding:0 0 4px}
.pop.settings .prow2{padding:10px 14px 4px;gap:12px}

/* real PDF viewer */
.pdfscroll{flex:1;min-height:0;overflow:auto;padding:12px;background:var(--solid2);position:relative}
.pdfpages{display:flex;flex-direction:column;align-items:center;gap:12px}
.pdfpage{position:relative;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.14);flex:none}
.pdfpage canvas{display:block}
.pdfhl{position:absolute;background:rgba(199,162,42,.3);border-radius:2px;mix-blend-mode:multiply;pointer-events:none}
.pdfhl.strong{background:rgba(255,196,0,.6);outline:2px solid rgba(255,170,0,.95)}
.cut{display:inline-block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;vertical-align:bottom}
.errbox{display:flex;align-items:flex-start;gap:12px;padding-top:14px}
.morerow{display:flex;justify-content:center;padding-top:10px}
.banner.nogap{margin-bottom:0}
.qarow[role=button]{cursor:pointer}
.rcol>*{flex:none}

/* multi-contract upload (layout from the ATI Demo design) */
.cbody{flex:1;min-height:0;display:flex}
.clist{width:240px;flex:none;border-right:1px solid var(--bs);padding:0;display:flex;flex-direction:column;gap:0;overflow:auto;background:var(--base)}
.clist-h{display:flex;align-items:center;gap:8px;height:42px;padding:0 16px;font-size:15px;font-weight:600;color:var(--fg1);border-bottom:1px solid var(--bs);flex:none}
.clist-h .cnt{background:none;color:var(--fg3);font-weight:400;font-size:15px;padding:0;min-width:0;height:auto}
.clist-h+.citem{margin-top:8px}
.citem{position:relative;display:flex;align-items:center;margin:2px 8px;border-radius:var(--r-card);flex:none}
.citem.on{background:var(--accent-sub)}
.citem:hover:not(.on){background:var(--d5)}
.citem-b{flex:1;min-width:0;display:flex;align-items:flex-start;gap:10px;min-height:58px;padding:10px 4px 10px 12px;border:0;background:transparent;border-radius:var(--r-card);color:var(--fg1);text-align:left}
.citem-b>svg{flex:none;width:20px;height:20px;margin-top:2px}
.citem .ct{display:flex;flex-direction:column;min-width:0;gap:1px}
.citem .c1{font-size:15px;line-height:1.4;font-weight:400}
.citem .c2{font-size:13px;line-height:1.4;color:var(--fg2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.citem-x{display:none;width:28px;height:28px;margin-right:8px;border:0;border-radius:50%;background:transparent;place-items:center;color:var(--fg1);padding:0;flex:none}
.citem:hover .citem-x,.citem.on .citem-x,.citem:focus-within .citem-x{display:grid}.citem-x:hover{background:var(--d10)}
.clist-foot{margin-top:auto;border-top:1px solid var(--bs);padding:12px;position:sticky;bottom:0;background:var(--base);flex:none}
.clist-add{display:flex;align-items:center;justify-content:center;gap:6px;width:100%;height:34px;border:2px solid var(--accent);border-radius:var(--r-full);background:var(--base);color:var(--fg-accent);font-weight:500}.clist-add:hover{background:var(--accent-sub-h)}
.cmid{flex:1;min-width:0;overflow:auto;padding:12px;display:flex;flex-direction:column;gap:12px}
.cmid>*{flex:none}
.csplit{flex:none;width:8px;margin:0 -4px;position:relative;z-index:2;cursor:col-resize;display:flex;justify-content:center;outline:none}
.csplit span{width:1px;height:100%;background:var(--bs);transition:background .15s,width .15s}
.csplit:hover span,.csplit:focus-visible span{width:3px;background:var(--accent)}
.cdoc{flex:1;min-width:0;border-left:0;display:flex;flex-direction:column;min-height:0;background:#fafafa}
.chead{font-size:18px;font-weight:600;color:var(--fg2);line-height:1.2;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.csub{margin-top:-8px}
.card{background:var(--base);border:1px solid var(--bs);border-radius:var(--r-extra);padding:12px 14px}
.aisum{background:var(--tonal);border:1px solid #e6e6e6;border-radius:var(--r-card)}
.aisum-t{padding:10px 16px 8px;display:flex;flex-direction:column;gap:8px;font-size:15px;line-height:1.6}
.aisum-b{border-top:1px solid #e6e6e6;padding:16px;display:flex;flex-direction:column;gap:12px}
.b15{font-weight:500;font-size:15px;line-height:1.6}.b13{font-weight:500;font-size:13px}
.sublabel{font-size:14px;font-weight:500;color:#666;line-height:22px}
.qalist{display:flex;flex-direction:column;gap:6px}
.qacard{display:flex;gap:8px;align-items:center;background:var(--base);border:1px solid var(--bs);border-radius:var(--r-extra);padding:8px 12px;cursor:pointer;font-size:13px}
.qacard:hover{background:var(--accent-sub-h)}.qacard.on{background:var(--accent-sub)}
.actcard{background:var(--base);border-radius:var(--r-extra);padding:12px;box-shadow:0 4px 5px rgba(0,0,0,.06);display:flex;flex-direction:column;gap:8px}
.actcard.on{box-shadow:0 0 0 2px var(--accent)}.actcard.done{opacity:.8}
.actrow{display:flex;align-items:center;justify-content:space-between;gap:8px}
.plainb{border:0;background:transparent;padding:0;text-align:left;cursor:pointer}
.tagc.ok{display:inline-flex;align-items:center;gap:4px;height:28px;padding:0 8px;border-radius:var(--r-soft);background:var(--t-green);font-weight:500;white-space:nowrap}
.disc{border:1px solid var(--bs);border-radius:var(--r-extra);background:var(--base);padding:8px 12px}
.disc-h{display:flex;align-items:center;gap:8px}
.disc-t{flex:1;text-align:left;border:0;background:transparent;font-weight:500;font-size:15px;padding:0}
.tagc{display:inline-flex;align-items:center;height:28px;padding:0 8px;border-radius:var(--r-soft);background:rgba(50,171,188,.1);font-weight:500;white-space:nowrap}
.disc-b{padding-top:8px}
.reader{flex:1;min-height:0;display:flex;flex-direction:column;background:#fafafa}
.reader:fullscreen{background:#fafafa}
.rdbar{display:flex;align-items:center;gap:12px;padding:8px 12px;border-bottom:1px solid var(--bs);flex:none;flex-wrap:wrap;background:var(--base)}
.vsep{width:1px;height:18px;background:var(--d10);flex:none}
.rdpage{display:flex;align-items:center;gap:8px}
.rdpage input{width:47px;height:28px;border:1px solid var(--bs);border-radius:6px;padding:0 8px;font:inherit;background:var(--base);color:var(--fg1)}
.zsel{width:77px;height:28px;border:1px solid var(--bs);border-radius:6px;padding:0 6px;font:inherit;background:var(--base);color:var(--fg1)}
.rdbody{flex:1;min-height:0;display:flex}
.rdbody .pdfscroll{background:#fafafa}
.thumbs{width:64px;flex:none;border-right:1px solid var(--bs);overflow:auto;padding:8px;display:flex;flex-direction:column;gap:6px;background:var(--base)}
.thumb{height:56px;flex:none;border:1px solid var(--bs);border-radius:6px;background:var(--solid2);font-size:12px;color:var(--fg2)}
.thumb.on{border-color:var(--accent);color:var(--fg-accent);background:var(--accent-sub)}
.errbox.card{align-items:flex-start}
.apcol.wide{max-width:1180px}

/* Figma Table Header + secondary navigation (Contract Management) */
.th{display:flex;gap:8px;align-items:flex-end;flex-wrap:wrap;margin-bottom:8px}
.th-title{flex:1;min-width:240px;display:flex;flex-direction:column;gap:4px}
.th-h{font-size:18px;font-weight:600;line-height:normal;padding-bottom:4px;color:var(--fg1)}
.th-views{display:flex;gap:12px;align-items:center}
.th-views .tabs{margin-bottom:0}
.selbar{display:inline-flex;align-items:center;gap:12px;font-size:13px}.selbar b{font-weight:500}
.sf{width:240px}
.page.tp,.pd .page.tp{padding:12px;max-width:none}
.pd-main>.fillpage.tp{padding-bottom:12px}
.gtbl th.sel,.gtbl td.sel{width:36px;min-width:36px;padding:0 8px}
.gtbl td.sel{height:36px}
.subnav2{padding:12px;border-right:1px solid var(--bs);display:flex;flex-direction:column;gap:4px;align-self:stretch;width:208px;overflow:auto}
.sn-h{height:28px;display:flex;align-items:center;font-size:15px;font-weight:500;color:var(--fg2)}
.sn-group{display:flex;flex-direction:column}
.rl-top{gap:10px}.rl-top .tabs{margin:0}.rl-sf{width:220px}
.app .rl-sec{height:32px;padding:0 14px;gap:6px;border-color:var(--accent);color:var(--fg-accent)}
.rl-bar{display:flex;align-items:center;padding:10px 16px}.app .rl-pill{height:32px;padding:0 14px;gap:6px}
.rl-tw{margin:0 16px 16px}.gtbl.rlt{min-width:0}.rlt td{white-space:nowrap}.rl-row{cursor:pointer}.rl-row:hover td{background:var(--accent-sub-h)}
.rlt th.rl-rad,.rlt td.rl-rad{width:28px;padding:0 4px}
.rlt th.rl-prih{white-space:nowrap;min-width:104px;width:104px}.th-sort{display:inline-flex;align-items:center;gap:4px;white-space:nowrap}.th-sort svg{flex:none}
.rl-pri{display:inline-flex;align-items:center;gap:4px;border:1px solid var(--bs);border-radius:var(--r-full);padding:0 8px;height:24px;color:var(--fg2);font-family:'Geist Mono',monospace;font-size:12px}
.rl-chip{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--bs);border-radius:var(--r-full);padding:0 10px;height:26px;color:var(--fg1);max-width:190px;background:var(--base)}
.rl-chip.ok{color:#2a7d4b}.rl-chip.ok svg{color:#2a7d4b}.rl-chip.calc{color:var(--fg1)}.rl-chip.calc svg{color:var(--fg-accent)}
.rl-name{max-width:320px}.rl-name .ellip,.rl-sum .ellip{display:block;max-width:100%}.rl-sum{max-width:340px;color:var(--fg2)}
.rl-more{font-size:12px;color:var(--fg3)}.rl-av{width:26px;height:26px;font-size:10px;background:#3f8f5a;color:#fff}
.rl-empty{margin:24px 16px;padding:32px;border:1px dashed var(--bs);border-radius:var(--r-extra);text-align:center}
.bc-btn{border:0;background:transparent;font:inherit;cursor:pointer;padding:2px 6px;margin:-2px -6px;border-radius:6px}.bc-btn:hover{color:var(--fg1)}
.bc-cur.pill{background:var(--d5);border-radius:var(--r-soft);padding:0 8px}
/* full-view builder (from bulk.jsx) */
.canvas:has(> .bd){display:flex;flex-direction:column}
.bd{flex:1;display:flex;flex-direction:column;min-height:0;background:var(--base);overflow:hidden;height:100%}
.bd-top{flex:none;display:flex;align-items:center;gap:8px;border-bottom:1px solid rgba(0,0,0,.1)}
.app .bd-title{margin:0;font-size:16px;font-weight:500}
.bd-top.pn{height:auto;min-height:53px;gap:20px;padding:10px 16px;border-bottom:1px solid #e6e6e6}
.app .pn-t{flex:0 1 auto;min-width:0;font-size:14px;font-weight:500;line-height:24px;color:#1a1a1a;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pn-ctl{flex:none;display:flex;align-items:center;gap:8px}.pn-div{width:1px;height:20px;background:#e6e6e6}
.pn-l{flex:1;min-width:0;display:flex;align-items:center;gap:8px}
.bd-body{flex:1;min-height:0;display:grid}
.bd-nav{position:relative;min-height:0;overflow:auto;padding:12px;border-right:1px solid rgba(0,0,0,.1);display:flex;flex-direction:column;gap:4px}
.bd-rail{border-right:1px solid rgba(0,0,0,.1);display:flex;justify-content:center;padding-top:12px}
.app .bd-rail-b{width:32px;height:32px;border:0;border-radius:8px;background:transparent;display:grid;place-items:center;padding:0;color:var(--fg2)}.app .bd-rail-b:hover{background:rgba(89,89,89,.06)}
.bd-main{min-height:0;overflow:auto;padding:20px max(20px,calc((100% - 860px)/2));display:flex;flex-direction:column;gap:12px;background:var(--solid2)}
.bd-card{flex:none;border:1px solid var(--bs);border-radius:12px;background:var(--base)}
.bd-panel{position:relative;min-height:0;display:flex;flex-direction:column;border-left:1px solid rgba(0,0,0,.1);background:var(--base)}
.bd-ph{flex:none;display:flex;align-items:center;gap:8px;height:48px;padding:0 12px;border-bottom:1px solid rgba(0,0,0,.08)}
.bd-tl{flex:1;display:flex;gap:2px;flex-wrap:nowrap}
.app .bd-t{height:28px;padding:0 10px;border:0;border-radius:6px;background:transparent;color:var(--fg2);font-size:13px}
.app .bd-t.on{background:var(--accent-sub);color:var(--fg-accent);font-weight:500}
.bd-pad{flex:1;min-height:0;overflow:auto;padding:16px}
.pbrs{position:absolute;top:0;bottom:0;width:8px;z-index:5;cursor:col-resize}.pbrs-right{right:-4px}.pbrs-left{left:-4px}
.pbrs::after{content:"";position:absolute;top:0;bottom:0;left:3px;width:2px;background:transparent;transition:background .12s}
.pbrs:hover::after,.pbrs:focus-visible::after{background:var(--accent)}.pbrs:focus-visible{outline:0}
.fxg{display:grid;grid-template-columns:1fr 1fr;gap:12px 12px}
.dsf{display:flex;flex-direction:column;gap:2px;min-width:0}.dsf.wide{grid-column:1 / -1}
.dsf-l{font-size:13px;font-weight:500;line-height:1.6;color:#454545}.dsf-req{color:#b52b2b}
.dsf-box{position:relative;display:flex;align-items:center;gap:8px;min-height:36px;padding:0 10px;background:#fff;border:1px solid rgba(0,0,0,.1);border-radius:6px;transition:border-color .12s}
.dsf-box:hover{border-color:rgba(0,0,0,.25)}.dsf-box:focus-within{border-color:#1132ee}
.dsf.err .dsf-box{border-color:#b52b2b}.dsf.dis .dsf-box{background:rgba(89,89,89,.1);border-color:rgba(0,0,0,.1)}
.dsf-box input,.dsf-box select,.dsf-box textarea{flex:1;min-width:0;width:100%;border:0;outline:0;background:transparent;padding:0;font:inherit;font-size:13px;line-height:1.6;color:var(--fg1);appearance:none;-webkit-appearance:none}
.app .dsf-box input:focus-visible,.app .dsf-box select:focus-visible,.app .dsf-box textarea:focus-visible{outline:0}
.dsf.dis .dsf-box input,.dsf.dis .dsf-box select{color:rgba(0,0,0,.45)}
.dsf-box.area{align-items:stretch;padding:6px 8px}.dsf-box.area textarea{resize:vertical;min-height:44px}
.dsf-ic{flex:none;color:#454545;pointer-events:none}.dsf-box select{cursor:pointer;padding-right:22px}.dsf-box:has(select) .dsf-ic{position:absolute;right:8px}
.dsf-h{font-size:12px;line-height:1.4;color:#737373}.dsf.err .dsf-h{color:#b52b2b}
.app .dsbtn{display:inline-flex;align-items:center;justify-content:center;gap:4px;border:1px solid transparent;border-radius:100px;font:inherit;font-size:13px;font-weight:500;line-height:1.6;white-space:nowrap;cursor:pointer}
.app .dsbtn.s{height:28px;padding:0 14px}.app .dsbtn.m{height:36px;padding:0 16px}
.app .dsbtn.s.tertiary,.app .dsbtn.s.destructive-tertiary{padding:0 12px}
.app .dsbtn.primary{background:#1132ee;color:#fff}.app .dsbtn.primary:hover:not(:disabled){background:#0d28bf}
.app .dsbtn.secondary{background:transparent;border-color:#1132ee;color:#1132ee}.app .dsbtn.secondary:hover:not(:disabled){background:rgba(17,50,238,.05)}
.app .dsbtn.tertiary{background:transparent;color:#1132ee}.app .dsbtn.tertiary:hover:not(:disabled){background:rgba(17,50,238,.05)}
.app .dsbtn.destructive-tertiary{background:transparent;color:#b52b2b}.app .dsbtn.destructive-tertiary:hover:not(:disabled){background:rgba(181,43,43,.05)}
.app .dsbtn.neutral{background:#fff;border-color:rgba(0,0,0,.1);color:#1f1f1f}
.app .dsbtn:disabled{background:rgba(89,89,89,.1);border-color:transparent;color:rgba(0,0,0,.4);cursor:not-allowed}
.app .dsbtn:focus-visible{outline:2px solid #1132ee;outline-offset:2px}
.rot{transform:rotate(90deg);transition:transform .12s}
.pb-nh{display:flex;align-items:center;gap:8px;padding:2px 4px 8px 8px;font-size:15px}
.pb-sel{padding:8px;border-bottom:1px solid var(--bs);margin-bottom:6px}.pb-sel label{cursor:pointer}.pb-sel p{margin:6px 0 2px}
.app .pb-ng{display:flex;align-items:center;gap:8px;width:100%;padding:8px;border:0;border-radius:8px;background:var(--solid2);text-align:left}
.pb-ng-t{display:flex;flex-direction:column;line-height:1.35}
.pb-sub{margin:0 8px 8px}
.cdoc.editing{display:flex;flex-direction:column;min-height:0}.cdoc-tabs{flex:none;display:flex;align-items:center;gap:8px;height:48px;padding:0 10px;border-bottom:1px solid var(--bs);background:var(--base)}
.pe{flex:1;min-height:0;display:flex;flex-direction:column;background:var(--base)}.pe-b{flex:1;min-height:0;overflow:auto;padding:16px;display:flex;flex-direction:column;gap:12px}
.pe-h{font-size:14px;font-weight:600;color:var(--fg1);margin-top:6px}.pe-cr{display:grid;grid-template-columns:1fr 1fr 1fr 28px;gap:8px;align-items:end}.pe-cr>.icon{margin-bottom:6px}.app .pe-add{align-self:flex-start}
.pe-f{flex:none;display:flex;align-items:center;gap:8px;padding:10px 16px;border-top:1px solid var(--bs)}
.pb-nav{transition:none}.pb-nav .pb-ni-t b{display:block}
.dr{display:flex;flex-direction:column;gap:12px}.dr-src{align-self:flex-start}
.pb{position:relative}
.pb-body.anim{transition:grid-template-columns .38s cubic-bezier(.4,0,.2,1)}
.pb-body.anim>.pb-nav,.pb-body.anim>.pb-main,.pb-body.anim>.bd-rail{overflow:hidden;transition:opacity .28s ease,transform .38s cubic-bezier(.4,0,.2,1)}
.pb-body.folded>.pb-nav,.pb-body.folded>.pb-main,.pb-body.folded>.bd-rail{opacity:0;transform:translateX(-32px)}
@keyframes drsIn{from{opacity:0;transform:translateX(24px)}to{opacity:1;transform:none}}
.drs.narrow{grid-template-columns:440px minmax(0,1fr) minmax(0,1.15fr)}
.drs>.drs-eob,.drs>.drs-calc{min-width:0;overflow:hidden;transition:opacity .28s ease .1s}.drs.entering>.drs-eob,.drs.entering>.drs-calc{opacity:0}.drs.leaving>.drs-eob,.drs.leaving>.drs-calc{opacity:0;transition-delay:0s;transition-duration:.15s}
@media (prefers-reduced-motion:reduce){.pb-body.anim,.pb-body.anim>*,.drs,.drs>*{transition:none}}
.dr-rp{margin:0 0 4px}.pv-test{margin-top:20px;padding-top:16px;border-top:1px solid var(--bs);display:flex;flex-direction:column;gap:10px}.pv-test-h{font-size:15px;font-weight:600;color:var(--fg1)}.dr-ro.dr-ro{flex-direction:column;gap:6px}.dr-ro-l{display:flex;align-items:flex-start;gap:10px;cursor:pointer}.app .dr-edit{display:inline-flex;align-items:center;gap:6px;align-self:flex-start;margin-left:26px}.dr-ro.dr-ro-own{flex-direction:row;align-items:flex-start}.dr-ro-own .dr-rt{width:100%}.dr-own-ft{display:flex;align-items:center;gap:8px}.dr-own-ft .link{white-space:nowrap}.dr-own-hl{display:inline-flex;align-items:center;gap:10px}.dr-ro-own{cursor:pointer}.dr-own-h{display:flex;align-items:baseline;justify-content:space-between;gap:8px}.dr-own-h .link{white-space:nowrap}.dr-ro-own,.dr-ro-own .dr-rt,.dr-ro-own .dr-own-ex{min-width:0;max-width:100%;box-sizing:border-box}.dr-ro-own .dr-pl .dsf.grow{flex:1 1 0;width:0;min-width:0}.dr-ro-own .dr-pl .dsf-box{min-width:0}.dr-ro-own .dr-pl select{width:100%;min-width:0}.dr-ro-own .dr-pl .dr-u{width:48px}.dr-ro-own .dr-pl{gap:4px}.dr-ro-own .dr-pl .dsf-box select{padding-right:22px;font-size:13px}.dr-own-ex{display:flex;flex-direction:column;gap:8px}.dr-pl{display:flex;align-items:center;gap:6px}.dr-pl .dsf.grow{flex:1;min-width:0}.dr-pl .dr-u{width:56px;flex:none}.dr-pl .dr-u input{text-align:right}.dr-cq{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--fg1)}.sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.dr-rad{border:0;margin:0;padding:0;min-width:0;display:flex;flex-direction:column;gap:6px}.dr-rad legend{margin-bottom:4px}
.dr-ro{display:flex;align-items:flex-start;gap:10px;padding:8px 10px;border:1px solid var(--bs);border-radius:8px;cursor:pointer;background:var(--base)}.dr-ro.on{border-color:var(--accent);background:var(--accent-sub-h)}.dr-ro input{margin-top:3px}
.dr-rt{display:flex;flex-direction:column;gap:2px;min-width:0}.dr-own{font-weight:400;color:var(--fg2)}
.bd-ph[hidden]{display:none}
.drv-verdict{font-size:12px;font-weight:600;border-radius:var(--r-full);padding:2px 10px}.drv-verdict.bad{background:#fbe9e7;color:#b52b2b}.drv-verdict.ok{background:#e6f4ea;color:#2a7d4b}.drv-verdict.over{background:#fdf5e7;color:#9a5a17}
.xl-t tr.xl-cut td:not(.xl-c0){color:var(--fg3)}.xl-t td.res{text-align:left;font-family:"Geist",sans-serif;color:var(--fg2);white-space:normal;min-width:110px;line-height:1.35}
.xbook{flex:1;min-height:0;display:flex;flex-direction:column}.ttip{position:relative;display:inline-block;outline:0}.ttip-n{text-decoration:underline dotted;text-decoration-color:var(--fg3);text-underline-offset:4px;cursor:help}
.ttip-b{display:flex;position:fixed;z-index:300;width:300px;flex-direction:column;gap:2px;padding:10px 12px;border-radius:8px;background:#1f1f1f;color:#fff;font-size:13px;font-weight:400;line-height:1.45;box-shadow:0 8px 24px rgba(0,0,0,.18);white-space:normal}
.ttip-b .muted{color:#bdbdbd}
.xg td{white-space:nowrap}.xg-tag{margin-left:8px;display:inline-flex;align-items:center;height:20px;padding:0 8px;border-radius:var(--r-full);background:#ecebfb;color:#1132ee;font-size:11px;font-weight:600;vertical-align:middle}.dr-testing{display:flex;flex-direction:column;gap:2px;padding:10px 12px;border-radius:8px;background:#f1f3fe}.xg td.xg-title{background:#fff;font-weight:600;color:#1f1f1f;padding-top:10px;font-family:'Geist',sans-serif}.xg td.xg-note{font-family:'Geist',sans-serif}.xg td.xg-note{color:#737373;font-style:italic}
.xg td.xg-h{background:#fafafa;font-weight:600;color:#1f1f1f;font-family:'Geist',sans-serif;white-space:normal;line-height:1.25;vertical-align:bottom;min-width:64px}
.xg td.xg-tot{font-weight:700;border-top:1.5px solid #1f1f1f;background:#fbfbfb}.xg td.neg{color:#c62828}.xg td.b{font-weight:700}.xg td.sel{box-shadow:inset 0 0 0 2px #1a7f37}
.xg tr.xg-final td{background:#eef6ef}.drs-calc{position:relative}
.ai-sum{flex:none;margin:10px 12px;padding:10px 12px;border-radius:8px;background:#f1f3fe;display:flex;flex-direction:column;gap:4px}.ai-sum-k{display:inline-flex;align-items:center;gap:6px;font-size:12px;color:#1132ee}.ai-sum-t{font-size:13px;line-height:1.5;color:var(--fg1)}.xb-summary td:nth-child(2),.xb-summary td:nth-child(3){white-space:normal;line-height:1.35;min-width:120px;max-width:200px;vertical-align:top;padding-top:6px;padding-bottom:6px}.xbook .xl-h{max-width:130px}.xbook .xl-wrap{flex:1;min-height:0;overflow:auto;background:#fff}
.xbook .xl-t td.sel{box-shadow:inset 0 0 0 2px #1a7f37;background:#fff}.xbook .xl-t td.r{text-align:right}.xl-off td{background:#f3f3f3;color:#737373}.xl-mut td{color:#737373}
.app .xl-link{border:0;background:transparent;padding:0;font:inherit;color:#1132ee;text-decoration:underline;text-underline-offset:2px;cursor:pointer;text-align:left}
.xl-tabs{flex:none;display:flex;align-items:flex-end;gap:2px;padding:0 8px;border-top:1px solid #d9d9d9;background:#f3f3f3;height:34px}
.app .xl-tab{height:28px;padding:0 14px;border:1px solid transparent;border-top:0;border-radius:0 0 6px 6px;background:transparent;font-size:12px;color:#454545;cursor:pointer}
.app .xl-tab:hover{background:#e9e9e9}.app .xl-tab.on{background:#fff;border-color:#d9d9d9;color:#1a7f37;font-weight:600;box-shadow:inset 0 -2px 0 #1a7f37}
.drv-work{margin:0;padding:12px 16px 12px 34px;font-size:13px;line-height:1.5;color:var(--fg1);background:#f1f3fe;border-bottom:1px solid var(--bs);display:flex;flex-direction:column;gap:4px}
.drv-rank{padding:12px 14px 0}.drv-rank-h{font-size:13px;font-weight:600;margin-bottom:6px;color:var(--fg1)}.xl-t.rk{min-width:0}.xl-t.rk tr.off td{color:var(--fg3);text-decoration:line-through}
.drv-order{margin:12px 14px 0;padding:10px 12px;border-radius:8px;background:#f1f3fe;font-size:13px;color:var(--fg1);line-height:1.5}
.drs{display:grid;grid-template-columns:300px minmax(0,1fr) minmax(0,1.15fr);transition:grid-template-columns .38s cubic-bezier(.4,0,.2,1);height:100%;min-height:0;margin:0}
.drs-c{min-height:0;display:flex;flex-direction:column;overflow:auto;border-right:1px solid var(--bs)}.drs-c:last-child{border-right:0}
.drs-l{padding:16px;overflow:auto}
.drs .drv-pdf{padding:12px}.drs .eob{padding:16px 14px;font-size:10.5px}.drs .eob-payer{font-size:13px}.drs .eob-t{font-size:11.5px}.drs .eob-meta{grid-template-columns:1fr;gap:3px}.drs .eob-meta span{min-width:86px}.drs .eob-t2 th,.drs .eob-t2 td{padding:3px}.drs .eob-t2 th{white-space:normal;vertical-align:bottom}.drs .eob-code{display:block}.drs .eob{font-size:10px}.drs-eob{background:#f4f4f5}.drs-calc .drv-ph .dsbtn{margin-left:auto}.drs-calc{display:flex;flex-direction:column;overflow:hidden}
.pb-panel .bd-pad:has(> .drs){padding:0;overflow:hidden}
.drv{position:absolute;inset:0;z-index:40;background:var(--base);display:flex;flex-direction:column;min-height:0}
.drv-top{flex:none;display:flex;align-items:center;gap:12px;min-height:53px;padding:8px 16px;border-bottom:1px solid #e6e6e6}
.drv-t,.drv-lt{margin:0;font-size:15px;font-weight:600;color:var(--fg1)}.drv-t{max-width:420px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.drv-sum{flex:none;display:flex;flex-wrap:wrap;gap:4px 6px;align-items:baseline;padding:10px 16px;font-size:13px;color:var(--fg1)}.drv .drv-sum{border-bottom:1px solid var(--bs)}
.drv-sum.bad{background:#fdf1ef}.drv-sum.ok{background:#eef7f1}.dr .drv-sum{border-radius:10px;flex-direction:column;align-items:flex-start;gap:4px;padding:12px}
.drv-body{flex:1;min-height:0;display:grid;grid-template-columns:minmax(360px,44%) minmax(0,1fr)}
.drv-l{position:relative;min-height:0;display:flex;flex-direction:column;border-right:1px solid var(--bs);background:#f4f4f5}
.drv-r{min-height:0;display:flex;flex-direction:column;overflow:auto}
.drv-ph{flex:none;display:flex;align-items:center;gap:8px;height:44px;padding:0 14px;border-bottom:1px solid var(--bs);background:var(--base)}
.drv-pdf{flex:1;min-height:0;overflow:auto;padding:20px}
.eob{background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.12);padding:24px 22px;font-size:11.5px;color:#222;font-family:Georgia,'Times New Roman',serif;max-width:720px;margin:0 auto}
.eob-h{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #222;padding-bottom:10px;margin-bottom:12px}.eob-payer{font-size:15px;font-weight:700}.eob-t{text-align:right;font-weight:700;font-size:13px}
.eob-meta{display:grid;grid-template-columns:1fr 1fr;gap:4px 18px;margin-bottom:14px}.eob-meta div{display:flex;gap:8px}.eob-meta span{color:#666;min-width:92px}
.eob-t2{width:100%;border-collapse:collapse}.eob-t2 th{text-align:left;border-bottom:1px solid #222;padding:4px 4px;font-weight:700}.eob-t2 td{padding:4px;border-bottom:1px solid #ddd;white-space:nowrap}.eob-t2 .r{text-align:right}.eob-t2 tfoot td{font-weight:700;border-top:1px solid #222;border-bottom:0}
.eob-legend{margin-top:12px;color:#444}.eob-code{color:#666;font-size:.9em}.eob-adj{white-space:nowrap}
.xl{display:flex;flex-direction:column;min-height:0;font-family:'Geist',sans-serif}
.xl-fx{display:flex;align-items:center;gap:10px;height:34px;padding:0 10px;border-bottom:1px solid #d9d9d9;background:#fff;font-size:12px}
.xl-ref{min-width:36px;padding:2px 6px;border:1px solid #d9d9d9;border-radius:3px;text-align:center;font-family:'Geist Mono',monospace}.xl-fxi{font-style:italic;color:#777}.xl-fxt{color:var(--fg1);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.xl-wrap{overflow:auto}
.xl-t{border-collapse:collapse;font-size:12px;font-family:'Geist Mono',monospace;min-width:100%}
.xl-t th,.xl-t td{border:1px solid #e1e1e1;padding:4px 8px;height:26px;white-space:nowrap;cursor:cell}
.xl-t th{background:#f3f3f3;color:#555;font-weight:500;text-align:center;font-family:'Geist',sans-serif}.xl-t th.on{background:#dfe7fd;color:#1132ee}
.xl-c0{background:#f3f3f3;color:#777;text-align:center;width:34px;font-family:'Geist',sans-serif}
.xl-t td.r{text-align:right}.xl-t td.on{background:#f3f6ff}
.xl-h{background:#fafafa;font-family:'Geist',sans-serif;font-weight:600;color:var(--fg1);max-width:170px;overflow:hidden;text-overflow:ellipsis}.xl-h.skip{color:var(--fg3);font-weight:400}.xl-h.new{color:#1132ee}
.xl-tot td{font-weight:700;background:#fbfbfb}
.drv-notes{display:flex;flex-direction:column;gap:6px;padding:14px}
.drv-n{display:grid;grid-template-columns:110px 1fr;column-gap:10px;row-gap:2px;padding:8px 10px;border-radius:8px;background:var(--solid2)}.drv-n .muted{grid-column:2}.drv-n.skip{opacity:.6}.drv-n.new{background:var(--accent-sub-h);box-shadow:inset 0 0 0 1px var(--accent)}
.drv-nk{font-size:12px;color:var(--fg3)}.dr-scope{flex:none}.dr-p{margin:0;color:var(--fg2);line-height:1.5}
.app .dr-run{align-self:flex-start}
.cp{position:relative}.cp-box{cursor:text;min-height:36px;flex-wrap:wrap;padding:4px 30px 4px 6px}.cp-box.on{border-color:#1132ee}
.cp-chips{display:flex;flex-wrap:wrap;gap:4px;flex:1;min-width:0;align-items:center}.cp-chips input{flex:1;min-width:90px;height:26px}
.cp-chip{display:inline-flex;align-items:center;gap:4px;height:24px;padding:0 4px 0 8px;border-radius:6px;background:var(--solid2);font-size:12px;color:var(--fg1)}
.app .cp-chip button{border:0;background:transparent;padding:0;display:grid;place-items:center;color:var(--fg2)}
.cp-menu{position:absolute;left:0;right:0;top:calc(100% + 4px);z-index:20;max-height:260px;overflow:auto;background:var(--base);border:1px solid var(--bs);border-radius:8px;box-shadow:0 6px 20px rgba(0,0,0,.12);padding:4px 0}
.cp-opt{display:flex;align-items:flex-start;gap:10px;padding:8px 12px;cursor:pointer}.cp-opt:hover{background:rgba(89,89,89,.05)}.cp-opt.on{background:var(--accent-sub-h)}.cp-opt input{margin-top:3px}.cp-opt>span{display:flex;flex-direction:column}
.dr-stale{display:flex;align-items:center;gap:6px;font-size:12px;color:#9a5a17}
.dr-res{display:flex;flex-direction:column;gap:10px;padding-top:6px;border-top:1px solid var(--bs)}.dr-sum{display:flex;justify-content:space-between;align-items:baseline;gap:8px}
.dr-card{border-radius:10px;background:var(--solid2);padding:12px;display:flex;flex-direction:column;gap:8px}
.dr-ch{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.dr-st{display:inline-flex;align-items:center;gap:4px;height:24px;padding:0 8px;border-radius:var(--r-full);font-size:12px;font-weight:500}.dr-st.ok{background:#e6f4ea;color:#2a7d4b}.dr-st.no{background:#fbe9e7;color:#b52b2b}
.dr-k{font-size:12px;font-weight:600;color:var(--fg3);letter-spacing:.03em;text-transform:uppercase}
.dr-conds{display:flex;flex-direction:column;gap:6px}.dr-cond{display:flex;flex-direction:column;gap:2px}
.dr-pill{display:inline-flex;align-items:center;gap:6px;align-self:flex-start;border:1px solid var(--bs);border-radius:var(--r-full);background:var(--base);padding:2px 10px;font-size:12px;color:var(--fg1)}.dr-pill.ok svg{color:#2a7d4b}.dr-pill.no svg{color:#b52b2b}.dr-op{color:var(--fg3)}
.dr-chg{display:flex;flex-direction:column;gap:4px;background:var(--base);border-radius:8px;padding:10px}.dr-amt{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.dr-none{background:var(--base);border-radius:8px;padding:10px;text-align:center;color:var(--fg2);font-size:13px}
.cr-tabs{display:flex;gap:6px;overflow-x:auto;padding-bottom:2px;scrollbar-width:thin}
.app .cr-tab{flex:none;display:flex;align-items:center;gap:6px;height:32px;padding:0 10px;border:1px solid var(--bs);border-radius:var(--r-full);background:var(--base);color:var(--fg2);font-size:12px}
.app .cr-tab.on{border-color:var(--accent);background:var(--accent-sub-h);color:var(--fg1)}.cr-id{font-family:'Geist Mono',monospace;color:var(--fg1)}.cr-pt{color:var(--fg3)}
.cr-dot{width:8px;height:8px;border-radius:50%;background:var(--bst)}.cr-dot.ok{background:#2a9953}
.cr-res{display:flex;flex-direction:column;gap:8px}.cr-meta{font-size:12px;color:var(--fg3)}
.cr-total{display:flex;justify-content:space-between;align-items:flex-end;gap:12px;padding:12px 14px;border-radius:10px;background:#f1f3fe}
.cr-k{font-size:12px;color:var(--fg2)}.cr-big{font-size:22px;font-weight:600;color:var(--fg1);line-height:1.2}.cr-billed{text-align:right;color:var(--fg1)}
.tl{list-style:none;margin:4px 0 0;padding:0;position:relative}
.tl-row{position:relative;display:flex;gap:12px;padding:0 0 12px}
.tl-row::before{content:"";position:absolute;left:11px;top:24px;bottom:0;width:2px;background:var(--bs)}.tl-row:last-child::before{display:none}
.tl-node{flex:none;position:relative;z-index:1;width:24px;height:24px;border-radius:50%;border:2px solid var(--bs);background:var(--base);display:grid;place-items:center;font-size:11px;font-weight:600;color:var(--fg2);font-family:'Geist Mono',monospace}
.tl-row.on .tl-node{border-color:#2a9953;color:#2a7d4b}.tl-row.new .tl-node{border-color:var(--accent);background:var(--accent);color:#fff}.tl-start .tl-node{width:12px;height:12px;margin:6px;border-width:2px}
.tl-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.tl-row.new .tl-main{background:var(--accent-sub-h);border-radius:8px;padding:4px 8px 8px;margin:-4px 0 0 -4px}
.app .tl-h{display:flex;align-items:center;gap:8px;width:100%;border:0;background:transparent;padding:2px 0;text-align:left;color:var(--fg1);min-height:24px}
.tl-name{flex:1;min-width:0;display:flex;align-items:center;gap:6px;font-weight:500}.tl-name .ellip{min-width:0}
.tl-amt{flex:none;font-family:'Geist Mono',monospace;font-size:13px;color:var(--fg1)}
.tl-row.skip .tl-name,.tl-row.skip .tl-sub{opacity:.6}
.tl-sub{display:flex;align-items:center;gap:8px;font-size:12px}.tl-st{font-weight:500;color:var(--fg2)}.tl-st.ok{color:#2a7d4b}
.tl-pad{flex:none;width:16px}.tl-start .tl-h{display:flex;align-items:center;gap:8px;min-height:24px}
.tl-d{display:flex;flex-direction:column;gap:6px;padding-top:6px}.tl-how{font-size:12px;color:var(--fg2)}
.ch-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px}
.ch-row{border-radius:10px;background:var(--solid2);padding:2px 4px 6px}.ch-row.new{box-shadow:inset 0 0 0 1px var(--accent);background:var(--accent-sub-h)}
.app .ch-h{display:flex;align-items:center;gap:8px;width:100%;border:0;background:transparent;padding:6px 6px 2px;text-align:left;color:var(--fg1)}
.ch-pri{flex:none;min-width:22px;height:20px;border-radius:var(--r-full);border:1px solid var(--bs);background:var(--base);display:grid;place-items:center;font-size:11px;font-family:'Geist Mono',monospace;color:var(--fg2)}
.ch-name{flex:1;min-width:0;display:flex;align-items:center;gap:6px}.ch-name .ellip{min-width:0}
.ch-tag{flex:none;font-size:11px;font-weight:500;color:var(--fg-accent);background:var(--base);border-radius:var(--r-full);padding:1px 8px}
.ch-st{flex:none;font-size:12px;border-radius:var(--r-full);padding:2px 10px;background:var(--base);color:var(--fg2);border:1px solid var(--bs)}.ch-st.on{background:#e6f4ea;color:#2a7d4b;border-color:transparent}
.ch-car{flex:none;color:var(--fg3);transition:transform .12s}.ch-car.up{transform:rotate(180deg)}
.ch-amt{display:flex;align-items:center;gap:6px;padding:0 8px 0 36px;font-size:13px}
.ch-d{display:flex;flex-direction:column;gap:6px;padding:6px 8px 4px 36px}.ch-v{max-width:160px}
.ch-final{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;padding:10px 12px;border-radius:10px;background:#f1f3fe}.ch-final .b{font-size:16px}
.popwrap{position:relative;flex:none}.menu.sj-menu{position:absolute;top:34px;right:0;left:auto;min-width:280px;padding:6px 0;border-radius:8px;z-index:30;background:var(--base);border:1px solid var(--bs);box-shadow:0 2px 16px rgba(0,0,0,.12)}
.app .dsbtn.sj{padding-right:10px}.sj-caret{width:0;height:0;border-left:4px solid transparent;border-right:4px solid transparent;border-top:5px solid currentColor;margin-left:2px}
.app .sj-i{display:flex;align-items:flex-start;gap:14px;width:100%;padding:10px 18px;border:0;background:transparent;text-align:left;cursor:pointer}.app .sj-i:hover:not(:disabled){background:rgba(89,89,89,.05)}.app .sj-i.on{background:rgba(17,50,238,.1)}.sj-i:disabled{cursor:default;opacity:.5}
.sj-n{flex:none;width:18px;height:18px;margin-top:3px;border:1.5px solid #1a1a1a;border-radius:3px;display:grid;place-items:center;font-size:11px;font-weight:700;color:#1a1a1a}.sj-n.on{background:#1132ee;border-color:#1132ee;color:#fff}
.sj-tx{display:flex;flex-direction:column;gap:2px;font-size:14px;color:#1a1a1a}.sj-st{font-size:13px;color:#737373}
.pb-rv-h{display:flex;flex-direction:column;gap:2px}.pb-rv-t{margin:0;font-size:18px;font-weight:600;color:var(--fg1)}
.pb-rv{cursor:pointer}.pb-rv-name{font-size:16px;font-weight:500;color:var(--fg1)}.pb-rv-in{padding:14px 20px 18px}
.pb-dl{display:grid;grid-template-columns:96px 1fr;gap:6px 12px;margin:0 0 14px}.pb-dl dt{color:var(--fg3)}.pb-dl dd{margin:0;color:var(--fg1)}
.pb-rv-k{font-size:12px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:var(--fg3);margin:4px 0 8px;padding-top:12px;border-top:1px solid var(--bs)}
.pb-terms{margin:0 0 8px}.rl-chip.req{color:#1132ee}.rl-chip.req svg{color:#1132ee}.rl-chip.off{color:var(--fg1)}.rl-chip.off svg{color:#c43c3c}
.pb-panel .pv-card{border:0;padding:0;background:transparent}
.bd-card.pb-card.act{border-color:var(--accent);box-shadow:0 0 0 1px var(--accent)}
.pb-rrail{border-right:0;border-left:1px solid rgba(0,0,0,.1)}
.pb-ni{display:flex;align-items:flex-start;gap:8px;padding:8px 10px;border-radius:8px;cursor:pointer}
.pb-ni:hover{background:rgba(89,89,89,.05)}.pb-ni.on{background:var(--accent-sub)}
.app .pb-ni-t{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px;border:0;background:transparent;padding:0;text-align:left;color:var(--fg1)}
.pb-ni-t b{font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pb-ni-e{font-size:12px;color:#b52b2b;line-height:1.4}
.pb-nav{padding-bottom:0}.pb-foot{margin:auto -12px 0}.app .pb-add{color:var(--fg-accent)}
.pb-eyebrow{font-size:12px;letter-spacing:.04em;color:var(--fg3);font-weight:500}
.pb-ch{display:flex;align-items:center;gap:8px;padding:14px 16px;border-bottom:1px solid var(--bs);flex-wrap:wrap}
.pb-title{flex:1 1 220px;min-width:160px;border:0;outline:0;font:inherit;font-size:18px;color:var(--fg1);background:transparent;padding:4px 0}.pb-title::placeholder{color:var(--fg3)}
.pb-sec{border-bottom:1px solid rgba(0,0,0,.06)}.pb-sec:last-child{border-bottom:0}
.pb-card.one{border:0;background:transparent;box-shadow:none;padding:0;display:flex;flex-direction:column;gap:16px;overflow:visible}
.pb-card.one>.pb-sec{border:1px solid var(--bs);border-radius:16px;background:var(--base)}
.app .pb-card.one .pb-sh{height:56px;font-size:16px;padding:0 20px 0 16px}
.pb-card.one .pb-in{padding:0 20px 20px 40px}
.pb-one-bar{display:flex;justify-content:flex-end}.bd-main.pb-main{background:var(--base);padding:16px 20px;gap:12px}.pb-card.one{gap:12px}
.app .pb-sh{display:flex;align-items:center;gap:8px;width:100%;height:46px;padding:0 16px 0 10px;border:0;background:transparent;font-size:15px;font-weight:500;color:var(--fg1);text-align:left}
.pb-in{padding:0 20px 18px 34px}
.fxg.pb-g3{grid-template-columns:repeat(3,minmax(0,1fr))}
.pb-cond{display:flex;flex-direction:column;gap:10px}
.pb-if{display:flex;align-items:center;gap:10px;padding:8px 12px;border-radius:8px;background:var(--accent-sub-h);color:var(--fg1)}.pb-if .seg{margin:0}
.pb-crow{display:grid;grid-template-columns:18px 1fr 1fr 1fr 32px;gap:10px;align-items:end}.pb-crow>svg,.pb-crow>.icon{margin-bottom:8px}
.pb-json{margin:0;font:12px/1.55 'Geist Mono',ui-monospace,monospace;white-space:pre-wrap;background:#fafafa;border:1px solid var(--bs);border-radius:8px;padding:12px;color:var(--fg1)}
.pb-test{display:flex;flex-direction:column;gap:8px;align-items:flex-start}
.pdt{display:flex;flex-direction:column;height:100%;min-height:0;background:var(--base)}
.pdt-top{flex:none;display:flex;align-items:center;gap:8px;height:52px;padding:0 12px 0 18px;border-bottom:1px solid var(--bs)}.pdt-id{font-size:16px;font-weight:500;color:var(--fg1)}
.pdt-body{flex:1;min-height:0;display:grid}
.pdt-ctl,.pdt-props{min-height:0;overflow:auto;display:flex;flex-direction:column}.pdt-ctl{border-right:1px solid var(--bs)}.pdt-props{border-left:1px solid var(--bs)}
.pdt-ph{flex:none;display:flex;align-items:center;gap:8px;height:52px;padding:0 12px 0 18px;border-bottom:1px solid var(--bs);font-size:15px}
.pdt-tabs{padding:12px 12px 8px;flex:none;border-bottom:1px solid var(--bs)}
.pdt-nav{display:flex;flex-direction:column;gap:2px;padding:10px}.pdt-hint{margin:2px 6px 8px}
.app .pdt-ni{display:flex;align-items:center;gap:10px;height:36px;padding:0 10px;border:0;border-radius:8px;background:transparent;text-align:left;color:var(--fg1)}.app .pdt-ni:hover{background:rgba(89,89,89,.05)}.app .pdt-ni.on{background:var(--accent-sub);color:var(--fg-accent)}.pdt-ni svg{color:var(--fg2)}
.pdt-main{min-height:0;display:flex;flex-direction:column}.pdt-main .pdt-ph .dsbtn{margin-left:4px}
.pdt-scroll{flex:1;min-height:0;overflow:auto}.pdt-in{max-width:820px;margin:0 auto;padding:22px 24px 40px;display:flex;flex-direction:column;gap:4px}
.pdt-t{margin:0 0 8px;font-size:18px;font-weight:600;color:var(--fg1)}
.pdt-sec{scroll-margin-top:12px}.app .pdt-sh{display:flex;align-items:center;gap:8px;height:42px;border:0;background:transparent;padding:0;font-size:16px;color:var(--fg1)}
.pdt-sb{display:flex;flex-direction:column;gap:12px;padding:4px 0 16px 24px}
.st-blk{background:var(--solid2);border-radius:12px;padding:14px 16px;display:flex;flex-direction:column;gap:10px}
.st-hd{display:flex;align-items:center;gap:8px}
.st-chip{display:inline-flex;align-items:center;gap:6px;align-self:flex-start;padding:4px 12px;border-radius:var(--r-full);background:#ecebfb;color:var(--fg1);font-size:13px}.st-chip svg{color:#5b6cf0}
.st-chip.trig{background:#fdf0e1}.st-chip.trig svg{color:#d98a2b}
.st-tx{color:var(--fg1);line-height:1.5}
.app .st-doc{width:32px;height:32px;border-radius:50%;border:1px solid var(--bs);background:var(--base);display:grid;place-items:center;padding:0;color:var(--fg1)}
.st-pe{background:#f1f3fe;border-radius:10px;padding:12px 14px;display:flex;flex-direction:column;gap:4px}.st-pek{display:inline-flex;align-items:center;gap:6px;font-size:12px;color:var(--fg-accent)}.st-pet{color:var(--fg1);font-size:15px;line-height:1.5;padding-left:20px}
.st-all{display:flex;align-items:center;gap:10px}.st-allk{padding:3px 12px;border-radius:var(--r-full);background:#ecebfb;font-size:12px;font-weight:500;color:var(--fg1)}
.st-pills{display:flex;flex-direction:column;align-items:flex-start;gap:6px;padding-left:14px;border-left:1px solid var(--bs);margin-left:18px}
.st-pill{display:inline-flex;align-items:center;gap:0;max-width:100%;border:1px solid var(--bs);border-radius:var(--r-full);background:var(--base);font-size:13px;color:var(--fg1);overflow:hidden}
.st-pill>svg{margin:0 6px 0 10px;flex:none;color:var(--fg2)}.st-pill>span{padding:5px 10px 5px 0}.st-op{border-left:1px solid var(--bs);padding-left:10px !important;color:var(--fg2)}.st-v{border-left:1px solid var(--bs);padding-left:10px !important}
.app .pv2-src{border:0;background:transparent;padding:0;font:inherit;color:inherit;text-align:left;cursor:pointer}.app .pv2-src:hover{color:var(--fg-accent);text-decoration:underline;text-underline-offset:3px}
.pdt-desc{margin:0;background:var(--solid2);border-radius:10px;padding:16px 18px;display:flex;flex-direction:column}.pdt-desc dt{color:var(--fg3);font-size:13px}.pdt-desc dd{margin:6px 0 0;color:var(--fg1);font-size:15px;line-height:1.55}.pdt-desc dd+dt{margin-top:18px}
.pdt-dl{display:grid;grid-template-columns:180px 1fr;gap:8px 16px;margin:0}.pdt-dl dt{color:var(--fg3)}.pdt-dl dd{margin:0;color:var(--fg1)}
.pdt-if{align-self:stretch}.pdt-if b{font-size:12px;background:var(--base);border-radius:var(--r-full);padding:2px 10px;color:var(--fg-accent)}
.pdt-conds{display:flex;flex-wrap:wrap;gap:6px}
.pdt-act{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:14px}.pdt-act li{display:flex;align-items:center;gap:10px;color:var(--fg1)}
.pdt-av{width:24px;height:24px;font-size:10px}.pdt-tog{flex:none;width:22px;height:12px;border-radius:6px;border:1.5px solid var(--fg3);position:relative;margin:0 1px}.pdt-tog::after{content:"";position:absolute;right:2px;top:2px;width:5px;height:5px;border-radius:50%;background:var(--fg3)}
.pdt-cm{display:flex;align-items:flex-end;gap:8px;border:1px solid var(--bs);border-radius:10px;padding:10px 10px 8px 14px;margin-top:6px}.pdt-cm textarea{flex:1;border:0;outline:0;resize:none;font:inherit;color:var(--fg1);background:transparent}
.pdt-pl{display:flex;flex-direction:column;gap:4px;margin:0;padding:16px 18px}.pdt-pl dt,.pdt-last dt{color:var(--fg3);font-size:13px;margin-top:10px}.pdt-pl dd,.pdt-last dd{margin:4px 0 0;color:var(--fg1)}
.pdt-last{border-top:1px solid var(--bs);margin:4px 18px 18px;padding-top:6px}
.pdt-st{display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 8px 0 10px;border:1px solid var(--bs);border-radius:var(--r-full);color:var(--fg1)}.pdt-st.on svg:first-child{color:#2a7d4b}.pdt-st select{border:0;background:transparent;font:inherit;appearance:none;-webkit-appearance:none;padding:0 2px;cursor:pointer}
.cl-alloc{margin:6px 0 4px}
.app .alloc-i{display:inline-grid;place-items:center;width:18px;height:18px;padding:0;border:0;border-radius:50%;background:transparent;color:#737373;cursor:pointer;vertical-align:middle}.app .alloc-i:hover{background:rgba(0,0,0,.06);color:#1f1f1f}.app .alloc-i.gear{width:28px;height:28px;border-radius:6px;color:#454545}
.alloc-pop{position:fixed;z-index:320;width:440px;background:var(--base);border:1px solid rgba(0,0,0,.1);border-radius:10px;box-shadow:0 12px 32px rgba(0,0,0,.16);padding:14px;display:flex;flex-direction:column;gap:10px;text-align:left;font-weight:400;white-space:normal}
.alloc-t{width:100%;border-collapse:collapse;font-size:12px}.alloc-t th,.alloc-t td{text-align:left;padding:6px 8px;border-bottom:1px solid var(--bs);vertical-align:top;color:var(--fg1)}.alloc-t th{background:#fafafa;font-weight:600}
.xl-alloc{margin-left:auto;align-self:center;display:inline-flex;align-items:center;gap:4px;font-size:12px;color:#454545}
.trc{border:1px solid var(--bs);border-radius:10px;padding:10px 12px;display:flex;flex-direction:column;gap:6px;margin:10px 0}.trc-r{display:flex;justify-content:space-between;gap:12px;align-items:baseline}.trc-r.off{opacity:.55}.trc-t{border-top:1px solid var(--bs);padding-top:6px;font-weight:600}.trc .ch-pri{display:inline-grid;vertical-align:middle;margin-right:4px}.trc-r>span:first-child{min-width:0}
.au{display:flex;flex-direction:column;min-height:100%}
.au-top{display:flex;align-items:center;gap:12px;padding:0 12px 0 16px;border-bottom:1px solid var(--bs);height:48px;flex:none;position:sticky;top:0;background:var(--base);z-index:3}
.au-tabs{display:flex;gap:8px;align-self:stretch}
.au-tabs button{position:relative;border:0;background:transparent;padding:0 8px;font-size:14px;font-weight:500;color:var(--fg2)}
.au-tabs button.on{color:var(--fg-accent)}.au-tabs button.on::after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:2px;background:var(--accent);border-radius:2px}
.app .au-new{height:32px;padding:0 16px;gap:6px}
.au-body{padding:16px;display:flex;flex-direction:column;gap:20px}
.au-kpis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}
.au-kpi{border:1px solid var(--bs);border-radius:var(--r-extra);padding:20px 20px 24px;min-height:104px;display:flex;flex-direction:column;gap:10px;align-items:flex-start}
.au-kn{display:flex;align-items:baseline;gap:8px}.au-num{font-size:36px;line-height:1;color:var(--fg1);font-weight:400}.au-kl{font-size:14px;color:var(--fg1)}
.au-wait{display:inline-flex;align-items:center;gap:6px;background:#fbe9e7;color:var(--fg1);border-radius:var(--r-full);padding:3px 10px;font-size:12px}
.au-sec{display:flex;flex-direction:column;gap:12px;border-top:1px solid var(--bs);padding-top:12px}
.au-h{display:flex;align-items:center;gap:8px;border:0;background:transparent;padding:4px 0;font-size:18px;font-weight:500;color:var(--fg1);text-align:left;align-self:flex-start}.au-h:hover{color:var(--fg-accent)}
.au-hn{font-size:13px;font-weight:400;color:var(--fg3)}.au-cs{font-size:12px;color:var(--fg3);margin-top:2px}
.au-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.au-card{display:flex;flex-direction:column;align-items:flex-start;gap:6px;text-align:left;border:1px solid var(--bs);border-radius:var(--r-extra);background:var(--base);padding:16px;min-height:96px}
.au-card:hover{border-color:var(--bst);background:var(--solid2)}
.au-ic{color:var(--fg-accent);margin-bottom:6px}.au-ct{font-size:14px;color:var(--fg1);display:flex;align-items:center;gap:8px}.au-cd{color:var(--fg2);line-height:1.5}
.sn-sec{display:flex;flex-direction:column;gap:2px}.sn-div{height:1px;background:var(--bs);margin:12px 0}
.sn-gh2{color:var(--fg2)}.sn-gh2 .flip{transform:rotate(180deg)}.sn-body .sn-list{padding-bottom:6px}
.sn-gh{display:flex;align-items:center;gap:6px;height:28px;border:0;background:transparent;padding:0;font-weight:500;color:var(--fg2);width:100%;text-align:left}
.sn-gh span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}.sn-gh svg{flex:none}.sn-gh svg:last-child{margin-left:2px}.flipc2{transform:rotate(180deg)}
.sn-body{display:flex}
.sn-list{flex:1;display:flex;flex-direction:column;gap:2px;padding-bottom:12px;min-width:0}
.sn-item{display:flex;align-items:center;gap:6px;width:100%;height:28px;padding:0 8px;border:0;background:transparent;border-radius:var(--r-soft);color:var(--fg2);text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sn-item:hover{background:var(--d5)}.sn-item.on{background:var(--accent-sub);color:#0d28bf}
.sn-item.top{padding:0}.sn-item svg{flex:none}
.cfg-h .muted{margin-left:auto;font-size:12px}

/* hover card on Expected allowed */
.hovr{display:inline-block;cursor:help;outline:none}
.hovr>.b{border-bottom:1px dotted var(--fg3)}
.hovr:focus-visible>.b{outline:2px solid var(--accent);outline-offset:2px;border-radius:2px}
.calc-pop{position:fixed;z-index:60;width:330px;display:flex;flex-direction:column;gap:6px;padding:12px;background:var(--base);border:1px solid var(--bs);border-radius:var(--r-extra);box-shadow:0 2px 8px rgba(0,0,0,.06),0 10px 28px rgba(0,0,0,.12);white-space:normal;text-align:left;font-weight:400;cursor:default;line-height:1.5;color:var(--fg1)}
.cp-h{font-weight:600;font-size:13px}
.cp-f{background:var(--solid2);border-radius:var(--r-soft);padding:6px 8px;font-family:'Geist Mono',ui-monospace,monospace;font-size:12px;overflow-wrap:anywhere}
.cp-row{display:flex;align-items:flex-start;gap:8px;padding:2px 0;border-bottom:1px solid var(--bs)}
.cp-row.off{color:var(--fg3)}.cp-row.off .cp-v{text-decoration:line-through}
.cp-l{flex:1;display:flex;flex-direction:column;min-width:0}.cp-l .muted{font-size:12px;line-height:1.4}
.cp-v{font-family:'Geist Mono',ui-monospace,monospace;font-weight:500;min-width:62px;text-align:right}
.cp-t{display:flex;justify-content:space-between;align-items:center;background:#141414;color:#e5e5e5;border-radius:var(--r-soft);padding:6px 10px;font-weight:600}
.cp-n{font-size:12px;color:var(--fg3);line-height:1.4}

/* fee schedule loader */
.cmid.wide2{flex:0 0 46%;min-width:420px}
.fee-prev{flex:1;background:var(--base)}
.fp-h{display:flex;justify-content:space-between;align-items:center;padding:10px 12px;border-bottom:1px solid var(--bs);flex:none}
.fp-b{flex:1;min-height:0;overflow:auto}
.fp-b .tbl{border-collapse:separate;border-spacing:0;min-width:max-content}
.fp-b tr.active td{background:var(--accent-sub)}
.fp-b tr.rm td{color:var(--fg3);text-decoration:line-through;background:var(--solid2)}
.fp-b tr.rm td:last-child{text-decoration:none}
.pad0{padding:2px 0 6px}
.emptyicon.bad{background:var(--t-red);color:var(--danger)}

/* Claims page: structure of the current Claims page */
.canvas:has(> .clpage){display:flex;flex-direction:column}
.clpage{flex:1;min-height:0;display:flex;flex-direction:column;position:relative}
.cl-top{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:8px 12px;flex:none}
.cl-tabs{display:flex;align-items:center;gap:6px}
.cl-tab{height:30px;padding:0 12px;border:0;border-radius:var(--r-soft);background:transparent;color:var(--fg1);white-space:nowrap}
.cl-tab:hover:not(.on){background:var(--d5)}.cl-tab.on{background:var(--accent-sub);color:var(--fg-accent)}
.cl-div{width:1px;height:24px;background:var(--bs);margin:0 6px}
.cl-act{display:flex;align-items:center;gap:6px}
.cl-act .tgl{width:34px;height:34px;border-radius:50%}.cl-act .tgl:disabled{opacity:.35;cursor:not-allowed}
.cl-filter{display:flex;align-items:center;gap:10px;padding:8px 12px;border-top:1px solid var(--bs);border-bottom:1px solid var(--bs);flex:none;flex-wrap:wrap}
.pillbtn{position:relative;display:inline-flex;align-items:center;gap:8px;height:30px;padding:0 14px;border:1px solid var(--bs);border-radius:var(--r-full);background:var(--base);font-weight:500;white-space:nowrap}
.pillbtn:hover:not(:disabled){background:var(--d5)}.pillbtn:disabled{opacity:.4;cursor:not-allowed}
.reddot{position:absolute;top:-2px;right:-2px;width:8px;height:8px;border-radius:50%;background:#e5214b}
.clsum{color:var(--fg2);font-size:12px;margin-left:auto}.clsum b{color:var(--fg1);font-weight:600}
.pop.dsp{width:280px;right:0;max-height:70vh;overflow:auto}
.clb{margin:8px 12px 0;flex:none}
.clwrap{flex:1;min-height:0;overflow:auto;position:relative}
.cltbl{border-collapse:separate;border-spacing:0;width:100%;min-width:max-content;font-size:13px}
.cltbl th{position:sticky;top:0;z-index:3;height:36px;padding:0 10px;background:var(--solid2);text-align:left;font-weight:400;color:var(--fg1);white-space:nowrap;border-bottom:1px solid var(--bs)}
.cltbl th.sortable{cursor:pointer}.cltbl th.sortable:hover{background:var(--d5)}
.sarrow{margin-left:8px;font-size:15px;line-height:1}
.cltbl td{height:42px;padding:0 10px;border-bottom:1px solid var(--bs);background:var(--base);color:var(--fg1);white-space:nowrap}
.cltbl th.sel,.cltbl td.sel{width:48px;min-width:48px;padding:0 0 0 12px}
.clrow{cursor:pointer}.clrow:hover td{background:var(--accent-sub-h)}.clrow.picked td{background:var(--accent-sub)}
.cltbl .asg-h,.cltbl .asg-c{position:sticky;right:0;z-index:2;box-shadow:-6px 0 8px -6px rgba(0,0,0,.12);text-align:center}
.cltbl th.asg-h{z-index:4}
.cltbl td.asg-c{background:var(--base)}.clrow:hover td.asg-c{background:#f1f5fd}.clrow.picked td.asg-c{background:#e8ecfd}
.clgrp td{height:41px;padding:0;background:var(--solid2);border-bottom:1px solid var(--bs)}
.clgin{position:sticky;left:0;display:flex;align-items:center;gap:8px;height:41px;padding-left:10px;width:max-content;max-width:calc(100vw - 280px)}
.gchip{display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 12px;border:1px solid var(--bs);border-radius:var(--r-soft);background:var(--base);white-space:nowrap}
.gchip.amt{border-radius:var(--r-full);background:var(--base)}.gchip.amt b{font-weight:500}.gsep{color:var(--fg3)}
.pill{display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 10px;border:1px solid var(--bs);border-radius:var(--r-full);background:var(--base);font-weight:500;white-space:nowrap}
.pill.st-underpaid svg{color:var(--danger)}.pill.st-denied svg{color:var(--danger)}.pill.st-appealed svg{color:#2b5fd9}.pill.st-recovered svg{color:#2a9953}.pill.st-paid svg{color:var(--fg3)}
.insdot{width:14px;height:14px;border-radius:50%;border:1.5px solid var(--fg3);display:inline-block}
.clid{font-weight:400}
.plink{border:0;background:transparent;padding:0;color:var(--fg-accent);font-size:13px;cursor:pointer}.plink:hover{text-decoration:underline}
.asg{width:30px;height:30px;border-radius:50%;border:1px solid var(--bst);background:var(--base);display:inline-grid;place-items:center;color:var(--fg2);padding:0;font-size:11px;font-weight:600}
.asg:hover{background:var(--d5)}.asg.on{background:var(--accent-sub);border-color:transparent;color:var(--fg-accent)}
.bulkbar{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);z-index:12;display:flex;align-items:center;gap:8px;background:#141414;color:#e5e5e5;border-radius:var(--r-full);padding:6px 8px 6px 18px;box-shadow:0 6px 24px rgba(0,0,0,.25)}
.bb-n{font-weight:500;margin-right:6px;white-space:nowrap}
.bb-btn{height:30px;padding:0 14px;border-radius:var(--r-full);border:1px solid rgba(255,255,255,.25);background:transparent;color:#e5e5e5;font-weight:500;display:inline-flex;align-items:center;gap:6px;white-space:nowrap}
.bb-btn:hover:not(:disabled){background:rgba(255,255,255,.1)}.bb-btn.primary{background:var(--accent);border-color:var(--accent);color:#fff}.bb-btn.primary:hover:not(:disabled){background:var(--accent-h)}.bb-btn:disabled{opacity:.4;cursor:not-allowed}
.shell.navoff{grid-template-columns:60px minmax(0,1fr)}.shell.navoff .sidecol{display:none}
.hdr-l .hbtn{width:28px;height:28px;margin:0 0 0 2px}.hdr-l .hbtn svg{margin:0}

/* custom views and Save as view */
.cl-tab.cv{display:inline-flex;align-items:center;padding:0;gap:0}
.cl-tab.cv .cv-b{height:30px;padding:0 12px;border:0;background:transparent;color:inherit;border-radius:var(--r-soft);white-space:nowrap}
.cl-tab.cv.on .cv-b{padding-right:4px}
.cv-x{width:22px;height:22px;margin-right:4px;border:0;border-radius:50%;background:transparent;color:inherit;display:grid;place-items:center;padding:0}.cv-x:hover{background:var(--d10)}
.pillbtn.accent{border-color:var(--accent);color:var(--fg-accent)}.pillbtn.accent:hover:not(:disabled){background:var(--accent-sub-h)}
.fchip .fk{opacity:.7;font-weight:400;margin-right:2px}
.pop.savev{width:340px;left:0;right:auto;padding:14px;display:flex;flex-direction:column;gap:10px}
.pop.savev:before{left:20px;right:auto}
.sv-h{font-weight:600;font-size:14px}
.sv-f{display:flex;flex-wrap:wrap;gap:6px}.sv-chip{background:var(--accent-sub);color:var(--fg-accent);border-radius:var(--r-full);padding:2px 10px;font-weight:500}
.sv-c{display:flex;gap:8px;align-items:flex-start;line-height:1.4}
.sv-b{display:flex;justify-content:flex-end;gap:8px}

/* Dashboards (layout follows the Financial Health dashboard) */
.dpage{padding:0 16px 40px;max-width:1500px}
.dhead{display:flex;align-items:center;justify-content:space-between;padding:12px 4px 10px}
.dbc{display:flex;align-items:center;gap:8px;font-size:18px}.dbc-l{border:0;background:transparent;color:var(--fg2);font-size:18px;padding:0}.dbc-l:hover{text-decoration:underline}
.dbc .bc-sep{padding:0 4px}
.dbar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:10px 4px;border-top:1px solid var(--bs);border-bottom:1px solid var(--bs);margin-bottom:16px}
.fpill{display:inline-flex;align-items:center;gap:8px;height:30px;padding:0 6px 0 12px;border:1px solid var(--bs);border-radius:var(--r-full);background:var(--base);white-space:nowrap}
.fpill .fis{background:var(--d5);border-radius:var(--r-full);padding:0 8px;color:var(--fg2)}
.dpill{position:relative;display:inline-flex;align-items:center;gap:4px;height:28px;padding:0 8px 0 10px;border:1px solid var(--bs);border-radius:var(--r-full);background:var(--base);font-weight:500}
.dpill select{appearance:none;-webkit-appearance:none;border:0;background:transparent;font:inherit;color:var(--fg1);padding:0 2px;outline:none;cursor:pointer}
.dpill:focus-within{box-shadow:0 0 0 2px var(--accent)}
.dpill svg{color:var(--fg2);pointer-events:none}
.fpill .dpill{border:0;height:26px;padding:0 6px 0 0;font-weight:500}
.drefresh{display:inline-flex;align-items:center;gap:6px;color:var(--fg2)}
.dsec{font-size:18px;font-weight:500;margin:22px 4px 10px}
.dgrid{display:grid;grid-template-columns:1fr 1fr;gap:16px;align-items:stretch}.dgrid.one{grid-template-columns:1fr}
.dcard{border:1px solid var(--bs);border-radius:var(--r-extra);background:var(--base);min-width:0}
.dc-h{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;padding:14px 16px 10px;border-bottom:1px solid var(--bs)}
.dc-t{font-size:15px;font-weight:500;display:flex;align-items:center;gap:6px}.dc-s{color:var(--fg2);margin-top:2px}
.dc-b{padding:14px 16px 16px}
.dc-top{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:8px}
.dc-big{font-size:28px;font-weight:400;line-height:1.2;letter-spacing:-.01em}
.dc-chg{display:flex;align-items:center;gap:4px;color:var(--fg2);font-size:13px}
.dc-goal{color:var(--fg2);font-size:12px;margin-top:2px}
.dc-pills{display:flex;gap:8px}
.dc-ct{font-size:15px;font-weight:500;margin:10px 0 4px}
.dlegend{display:flex;flex-wrap:wrap;gap:14px;color:var(--fg2);margin-bottom:6px}.dlegend i{display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:6px}
.dchart{width:100%}
.dc-note{margin-top:12px;border:1px solid #E8C98A;background:#FDF3E1;border-radius:var(--r-soft);padding:6px 10px;color:var(--fg1)}
.dc-note.amber2{background:#FDF3E1}
.infotip{position:relative;display:inline-grid;place-items:center;color:var(--fg2);cursor:help;outline:none}
.infotip:hover::after,.infotip:focus::after{content:attr(data-tip);position:absolute;left:0;top:22px;z-index:30;width:260px;padding:8px 10px;background:#141414;color:#e5e5e5;border-radius:var(--r-soft);font-size:12px;font-weight:400;line-height:1.45;white-space:normal;box-shadow:0 6px 20px rgba(0,0,0,.25)}
.infotip:focus-visible{outline:2px solid var(--accent);border-radius:50%}
.ctip{background:#fff;border:1px solid var(--bs);border-radius:var(--r-soft);padding:8px 10px;box-shadow:0 4px 16px rgba(0,0,0,.12);font-size:12px}
.crow3{display:flex;align-items:center;gap:6px;margin-top:2px}.crow3 i{width:8px;height:8px;border-radius:2px}.crow3 b{margin-left:auto;padding-left:14px;font-weight:600}
.pop.goalp{width:240px;right:0;padding:12px;display:flex;flex-direction:column;gap:10px;top:28px}
.pipe{display:flex;flex-direction:column;gap:8px;margin-top:6px}
.prow4{display:grid;grid-template-columns:150px 1fr 76px 84px;gap:10px;align-items:center}
.pbar{height:14px;background:var(--d5);border-radius:3px;overflow:hidden;display:block}.pbar i{display:block;height:100%;border-radius:3px}
.pv{text-align:right;font-weight:500}.pn{font-size:12px;white-space:nowrap}
.dstats{display:flex;gap:18px}.dstats div{display:flex;flex-direction:column;align-items:flex-end}.dstats b{font-weight:500;font-size:15px}.dstats span{font-size:12px;color:var(--fg2)}.dstats .neg b,.dstats .neg span{color:var(--danger)}
.cohort{display:flex;flex-direction:column;gap:16px;margin-top:6px}
.crow2{display:grid;grid-template-columns:180px 1fr 120px 120px;gap:12px;align-items:center}
.dlist{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;padding:16px 4px}
.dli{text-align:left;border:1px solid var(--bs);border-radius:var(--r-extra);background:var(--base);padding:16px;display:flex;flex-direction:column;gap:6px}.dli:hover{background:var(--accent-sub-h)}
@media (max-width:1100px){.dgrid{grid-template-columns:1fr}.dlist{grid-template-columns:1fr}.crow2{grid-template-columns:1fr}}
.clmore td{height:40px;text-align:center;background:var(--solid2);border-bottom:1px solid var(--bs)}

/* rules: each one is approved by the user */
.rules-card{border:1px solid var(--bs);border-radius:var(--r-extra);background:var(--solid2);padding:12px;display:flex;flex-direction:column;gap:10px}
.rc-h{display:flex;justify-content:space-between;align-items:flex-start;gap:12px}
.gwait{height:26px;padding:0 10px;border:1px solid #E8C98A;border-radius:var(--r-full);background:#FDF3E1;color:#7a5a12;font-weight:500;white-space:nowrap}.gwait:hover{background:#FBE9C4}
.tagc.draft{display:inline-flex;align-items:center;gap:4px;height:28px;padding:0 8px;border-radius:var(--r-soft);background:var(--d5);color:var(--fg1);font-weight:500;white-space:nowrap}

/* a rule, laid out as If and Then */
.rule-row{display:flex;flex-direction:column;gap:6px;padding:12px 14px 12px;border:1px solid var(--bs);border-radius:var(--r-card);background:var(--base)}
.rule-row.focus{box-shadow:0 0 0 2px var(--accent)}
.rr-h{display:flex;justify-content:space-between;align-items:flex-start;gap:12px}
.rr-t{font-size:15px;line-height:1.45;padding-top:3px}.rr-t b{font-weight:600}
.rr-s{display:flex;align-items:center;gap:10px;flex:none}
.rr-k{font-size:13px;font-weight:500;color:var(--fg3);margin-top:6px}
.rr-c{display:flex;gap:10px}
.rr-line{width:2px;border-radius:2px;background:var(--bst);flex:none;margin-left:15px}
.rr-item{display:flex;align-items:center;gap:10px;min-width:0;flex:1}
.rr-ic{width:32px;height:32px;border-radius:var(--r-soft);display:grid;place-items:center;flex:none}
.rr-ic.cond{background:#E6E0F3;color:#4B3A85}.rr-ic.act{background:#DDEBDC;color:#2F5F33}
.rr-tx{flex:1;min-width:0;font-size:14px;line-height:1.4}
.srcchip{display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 10px;border:0;border-radius:var(--r-soft);background:var(--d5);color:var(--fg1);white-space:nowrap;flex:none}
.srcchip:hover{background:var(--d10)}
.rr-eff{display:flex;gap:6px;align-items:flex-start;margin-top:8px;padding-top:8px;border-top:1px solid var(--bs);line-height:1.45}
.rr-eff svg{flex:none;margin-top:2px}

/* view creation as in the Claims page */
.fchip2{display:inline-flex;align-items:center;gap:2px;height:30px;padding:0 4px 0 12px;border:1px solid var(--bs);border-radius:var(--r-full);background:var(--base);white-space:nowrap}
.fchip2 .fc-f{display:inline-flex;align-items:center;gap:6px;font-weight:500;margin-right:6px}
.fchip2 .fc-op,.fchip2 .fc-v{display:inline-flex;align-items:center;gap:4px;height:24px;padding:0 6px 0 10px;border:0;border-radius:var(--r-full);background:transparent;color:var(--fg1)}
.fchip2 .fc-op{background:var(--d5)}.fchip2 .fc-op:hover,.fchip2 .fc-v:hover{background:var(--d10)}
.fchip2 .fc-x{width:24px;height:24px;margin-left:2px;border:0;border-radius:50%;background:transparent;display:grid;place-items:center;padding:0;color:var(--fg1)}.fchip2 .fc-x:hover{background:var(--d10)}
.fchip2 .popwrap .menu{left:0;right:auto;top:30px;min-width:190px}
.fvmenu{max-height:300px;overflow:auto}
.menu-i.chk{display:flex;align-items:center;gap:8px;cursor:pointer;width:100%}.menu-i.chk input{margin:0}
.rstbtn{border:0;background:transparent;color:var(--fg2);padding:0 6px;height:30px}.rstbtn:hover{color:var(--fg1)}
.pillbtn.primary{background:var(--accent);border-color:var(--accent);color:#fff}.pillbtn.primary:hover:not(:disabled){background:var(--accent-h)}
.pillbtn.primary:disabled{background:var(--d10);border-color:transparent;color:var(--fg3);opacity:1}
.cl-name{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 12px;border-top:1px solid var(--bs);flex:none}
.cl-nameinput{width:min(580px,60%);height:40px;padding:0 12px;border:2px solid var(--accent);border-radius:var(--r-soft);font:inherit;font-size:15px;outline:none;background:var(--base);color:var(--fg1)}
.cl-nameinput::placeholder{color:var(--fg3)}
.pbtn:disabled{opacity:.4;cursor:not-allowed}

/* drill-in from the underpaid tiles, and the win rate tile */
.dc-click{border:0;background:transparent;padding:0;text-align:left;display:inline-flex;align-items:center;gap:4px;cursor:pointer;color:var(--fg1);font-family:inherit}
.dc-big.dc-click{font-size:28px;font-weight:400;line-height:1.2;letter-spacing:-.01em}
.dc-click svg{color:var(--fg3);margin-top:3px}.dc-click:hover{color:var(--fg-accent)}.dc-click:hover svg{color:var(--fg-accent)}
.dgrid.three{grid-template-columns:repeat(3,minmax(0,1fr))}
.dstats.wr{justify-content:space-between;gap:12px;margin:2px 0 8px}.dstats.wr div{align-items:flex-start}
.dstats.big{gap:28px}.dstats.big div{align-items:flex-start}.dstats.big b{font-size:24px;font-weight:400;letter-spacing:-.01em}.dstats.big span{font-size:13px}
.drill{display:flex;flex-direction:column;gap:12px;padding-top:12px}
.dr-top{display:flex;justify-content:space-between;align-items:flex-start;gap:12px}
.dr-tabs{margin:4px 0 0}
.dr-grp{display:flex;align-items:center;gap:10px}
.dr-wrap{border:1px solid var(--bs);border-radius:var(--r-extra);overflow:auto;background:var(--base)}
.dr-wrap .cltbl{min-width:900px}
@media (max-width:1300px){.dgrid.three{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:1100px){.dgrid.three{grid-template-columns:1fr}}
.dgrid+.dgrid{margin-top:16px}

/* tapping a card divides the screen: the card and its breakdown on the left, the claims on the right */
.dcard.opens{cursor:pointer;transition:box-shadow .12s,border-color .12s}.dcard.opens:hover{border-color:var(--bst);box-shadow:0 2px 10px rgba(0,0,0,.06)}
.split{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px;align-items:start;padding-top:4px}
.sp-l{display:flex;flex-direction:column;gap:16px;min-width:0}
.sp-r{position:sticky;top:8px;min-width:0}
.sp-claims{display:flex;flex-direction:column;max-height:calc(100vh - 150px)}
.sp-ch{align-items:center}
.sp-scroll{overflow:auto;flex:1;min-height:0}.sp-scroll .cltbl{min-width:880px}
.sp-bar{display:flex;align-items:center;gap:10px;padding:8px 14px;border-bottom:1px solid var(--bs);flex:none}
.sp-search{height:34px;width:100%;border:1px solid var(--bst);border-radius:var(--r-soft);padding:0 10px;font:inherit;outline:none;background:var(--base);color:var(--fg1)}
.sp-search:focus{border-color:var(--accent);box-shadow:0 0 0 1px var(--accent)}
.sp-tbl{width:100%;border-collapse:separate;border-spacing:0;margin-top:10px}
.sp-tbl th{background:var(--solid2);font-weight:400;height:36px;padding:0 12px;text-align:left;border-bottom:1px solid var(--bs)}.sp-tbl th.r,.sp-tbl td.r{text-align:right}
.sp-tbl td{height:42px;padding:0 12px;border-bottom:1px solid var(--bs)}
.sp-tbl .pickrow{cursor:pointer}.sp-tbl .pickrow:hover td{background:var(--accent-sub-h)}.sp-tbl .pickrow.picked td{background:var(--accent-sub)}
.defh{display:flex;width:100%;justify-content:space-between;align-items:center;border:0;background:transparent;text-align:left;padding:16px;cursor:pointer;border-bottom:0}
.defb{padding-top:0}.defk{font-size:12px;font-weight:500;color:var(--fg3);text-transform:uppercase;letter-spacing:.04em;margin:8px 0 2px}.defb p{margin:0 0 8px;line-height:1.55}
@media (max-width:1150px){.split{grid-template-columns:1fr}.sp-r{position:static}.sp-claims{max-height:none}}
.dgrid>.dcard.wide{grid-column:1/-1}

/* appeal flow: the packets list at the far left, like the contracts list */
.aprow{flex:1;min-height:0;display:flex}
.apmain{flex:1;min-width:0;min-height:0;display:flex;flex-direction:column}
.apclist{border-top:1px solid var(--bs)}
.apclist .okc{color:#2a9953}
.toast{position:fixed;bottom:76px;left:50%;transform:translateX(-50%);background:#141414;color:#e5e5e5;padding:8px 16px;border-radius:var(--r-soft);z-index:50;box-shadow:0 6px 8px rgba(0,0,0,.25);max-width:80vw}
@media (prefers-reduced-motion:reduce){.spin{animation:none}.sw span{transition:none}}
@media (max-width:1000px){.shell{grid-template-columns:1fr}.sidecol{display:none}.cols,.hub,.two{grid-template-columns:1fr}.split{grid-template-columns:1fr}.crow{grid-template-columns:1fr}.hdr-c{display:none}}
`;
