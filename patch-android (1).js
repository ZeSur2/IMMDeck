const VERSION = '0.10'; // bump this one number each big update (0.11, 0.12 ...)
// IMMDeck build patch - ONE FILE, nothing else needed. Upload it, do not retype.
const MOD_B64=[
'LyogPT09PT0gSU1NRGVjayAwLjEwIG1vZCAoaW5qZWN0ZWQgYnkgcGF0Y2gtYW5kcm9pZC5qcykgPT09PT0gKi8Kewpjb25zdCBj',
'c3M9ZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3R5bGUnKTsKY3NzLnRleHRDb250ZW50PWAKLnZpZXc6bm90KC5vcGVuKSwudmll',
'dzpub3QoLm9wZW4pICp7cG9pbnRlci1ldmVudHM6bm9uZSFpbXBvcnRhbnR9Ci5tMTBvdntwb3NpdGlvbjphYnNvbHV0ZTtpbnNl',
'dDowO3otaW5kZXg6OTI7YmFja2dyb3VuZDojMGIwYjBkO29wYWNpdHk6MDt2aXNpYmlsaXR5OmhpZGRlbjt0cmFuc2l0aW9uOm9w',
'YWNpdHkgLjI4cyx2aXNpYmlsaXR5IDBzIC4yOHM7b3ZlcmZsb3c6aGlkZGVufQoubTEwb3Yub3BlbntvcGFjaXR5OjE7dmlzaWJp',
'bGl0eTp2aXNpYmxlO3RyYW5zaXRpb246b3BhY2l0eSAuMjhzfQoubTEwb3YgaW5wdXR7LXdlYmtpdC11c2VyLXNlbGVjdDp0ZXh0',
'O3VzZXItc2VsZWN0OnRleHQ7d2lkdGg6MTAwJTtwYWRkaW5nOjE0cHggMTZweDtib3JkZXItcmFkaXVzOjE2cHg7YmFja2dyb3Vu',
'ZDpyZ2JhKDI1NSwyNTUsMjU1LC4xMSk7Y29sb3I6I2YxZjJmNTtmb250OmluaGVyaXQ7Zm9udC1zaXplOjE2cHg7Ym9yZGVyOjA7',
'b3V0bGluZTowfQoubTEwcm93e2Rpc3BsYXk6ZmxleDtnYXA6MTBweDttYXJnaW4tdG9wOjEwcHh9Ci5tMTByb3cgYnV0dG9uLC5t',
'MTBie2ZsZXg6MTtwYWRkaW5nOjE0cHg7Ym9yZGVyLXJhZGl1czoxOHB4O2JhY2tncm91bmQ6cmdiYSgyNTUsMjU1LDI1NSwuMTIp',
'O2ZvbnQtd2VpZ2h0OjgwMDtsZXR0ZXItc3BhY2luZzouMDVlbTt0ZXh0LXRyYW5zZm9ybTp1cHBlcmNhc2U7Zm9udC1zaXplOjEz',
'cHh9Ci5tMTByb3cgLmdve2JhY2tncm91bmQ6I2YzZjRmNztjb2xvcjojMTExfQojdkVkaXR7cG9zaXRpb246YWJzb2x1dGU7ei1p',
'bmRleDozO3JpZ2h0OjE0cHg7Ym90dG9tOmNhbGModmFyKC0tc2IpICsgODRweCk7YmFja2dyb3VuZDpyZ2JhKDIwLDIwLDIyLC40',
'NSl9CiNlZEltZywjcGdCZ3twb3NpdGlvbjphYnNvbHV0ZTtpbnNldDowO3dpZHRoOjEwMCU7aGVpZ2h0OjEwMCU7b2JqZWN0LWZp',
'dDpjb250YWlufQojZWRJbWd7b3BhY2l0eTouNX0KI3BnQmd7b2JqZWN0LWZpdDpjb3ZlcjtmaWx0ZXI6Ymx1cigzNHB4KSBicmln',
'aHRuZXNzKC40NSk7dHJhbnNmb3JtOnNjYWxlKDEuMil9CiNlZFBsdXN7cG9zaXRpb246YWJzb2x1dGU7bGVmdDo1MCU7dG9wOjUw',
'JTt3aWR0aDo4NHB4O2hlaWdodDo4NHB4O21hcmdpbjotNDJweCAwIDAgLTQycHg7Ym9yZGVyLXJhZGl1czo1MCU7YmFja2dyb3Vu',
'ZDpyZ2JhKDI1NSwyNTUsMjU1LC4yKTtib3JkZXI6MXB4IHNvbGlkIHJnYmEoMjU1LDI1NSwyNTUsLjM1KTtmb250LXNpemU6NDRw',
'eDtmb250LXdlaWdodDozMDA7ZGlzcGxheTpncmlkO3BsYWNlLWl0ZW1zOmNlbnRlcn0KI2VkQ3Vye3Bvc2l0aW9uOmFic29sdXRl',
'O2xlZnQ6MjRweDtyaWdodDoyNHB4O3RvcDpjYWxjKDUwJSArIDU4cHgpO3RleHQtYWxpZ246Y2VudGVyO2ZvbnQtc2l6ZToxM3B4',
'O2NvbG9yOnZhcigtLW11dCk7d29yZC1icmVhazpicmVhay1hbGx9CiNlZFBhbmVse3Bvc2l0aW9uOmFic29sdXRlO2xlZnQ6MThw',
'eDtyaWdodDoxOHB4O2JvdHRvbTpjYWxjKHZhcigtLXNiKSArIDI0cHggKyB2YXIoLS1rYiwwcHgpKTtkaXNwbGF5Om5vbmV9CiNl',
'ZFNjZW5lLmVkICNlZFBhbmVse2Rpc3BsYXk6YmxvY2t9CiNlZFNjZW5lLmVkICNlZFBsdXN7ZGlzcGxheTpub25lfQojaW1tTG9j',
'a3tncmlkLWNvbHVtbjoxLy0xO2p1c3RpZnktc2VsZjpjZW50ZXI7d2lkdGg6NTglO3RyYW5zaXRpb246YmFja2dyb3VuZCAuMzVz',
'LGNvbG9yIC4zNXN9CiNpbW1DdGwubGsgI2ltbUxvY2t7YmFja2dyb3VuZDpyZ2JhKDI1NSw3MCw3MCwuMzgpO2NvbG9yOiNmZmZ9',
'CiNsb2NrUGFuZWx7Z3JpZC1jb2x1bW46MS8tMTtkaXNwbGF5Om5vbmV9CiNpbW1DdGwubGsgI2xvY2tQYW5lbHtkaXNwbGF5OmJs',
'b2NrfQojaW1tU2hvdy5jdGw6aGFzKCNpbW1DdGwubGspICNpbW1DdGx7dG9wOmNhbGModmFyKC0tc3QpICsgOTBweCl9Ci5tMTBp',
'bntwb3NpdGlvbjphYnNvbHV0ZTtsZWZ0OjA7cmlnaHQ6MDt0b3A6Y2FsYyh2YXIoLS1zdCkgKyA1NnB4KTtib3R0b206MDtwYWRk',
'aW5nOjAgMjBweDtvdmVyZmxvdy15OmF1dG87ZGlzcGxheTpmbGV4O2ZsZXgtZGlyZWN0aW9uOmNvbHVtbjtnYXA6MTJweH0KLm0x',
'MGh7Zm9udC1zaXplOjI0cHg7Zm9udC13ZWlnaHQ6ODAwO2xldHRlci1zcGFjaW5nOi4wNGVtO3RleHQtdHJhbnNmb3JtOnVwcGVy',
'Y2FzZTt0ZXh0LWFsaWduOmNlbnRlcjttYXJnaW46OHB4IDB9Ci5tMTB0e2Rpc3BsYXk6ZmxleDtnYXA6OHB4fQoubTEwdCBidXR0',
'b257ZmxleDoxO3BhZGRpbmc6MTJweCAwO2JvcmRlci1yYWRpdXM6MTZweDtiYWNrZ3JvdW5kOnJnYmEoMjU1LDI1NSwyNTUsLjEp',
'O2ZvbnQtd2VpZ2h0OjgwMDtmb250LXNpemU6MTIuNXB4O2xldHRlci1zcGFjaW5nOi4wNmVtO3RleHQtdHJhbnNmb3JtOnVwcGVy',
'Y2FzZX0KLm0xMHQgYnV0dG9uLm9ue2JhY2tncm91bmQ6I2YzZjRmNztjb2xvcjojMTExfQoubTEwbHtmb250LXNpemU6MTJweDtm',
'b250LXdlaWdodDo4MDA7bGV0dGVyLXNwYWNpbmc6LjA3ZW07dGV4dC10cmFuc2Zvcm06dXBwZXJjYXNlO2NvbG9yOnZhcigtLW11',
'dCk7bWFyZ2luLXRvcDo0cHh9CiNwZ1Bvc3Rlcnt3aWR0aDo0NiU7YXNwZWN0LXJhdGlvOjIvMztvYmplY3QtZml0OmNvdmVyO2Jv',
'cmRlci1yYWRpdXM6MTRweDthbGlnbi1zZWxmOmNlbnRlcjtib3gtc2hhZG93OjAgMTZweCAzNnB4IHJnYmEoMCwwLDAsLjU1KX0K',
'LnBnU3tib3JkZXItcmFkaXVzOjIwcHg7YmFja2dyb3VuZDpyZ2JhKDI1NSwyNTUsMjU1LC4wOCk7cGFkZGluZzoxMnB4fQoucGdT',
'LmRvbmV7YmFja2dyb3VuZDpyZ2JhKDYwLDE5MCwxMTAsLjIyKX0KLnBnU2h7ZGlzcGxheTpmbGV4O2p1c3RpZnktY29udGVudDpz',
'cGFjZS1iZXR3ZWVuO3dpZHRoOjEwMCU7Zm9udC13ZWlnaHQ6ODAwO2xldHRlci1zcGFjaW5nOi4wNWVtO3RleHQtdHJhbnNmb3Jt',
'OnVwcGVyY2FzZTtmb250LXNpemU6MTNweDtwYWRkaW5nOjRweCA0cHggMTBweH0KLnBnRXtkaXNwbGF5OmZsZXg7ZmxleC13cmFw',
'OndyYXA7Z2FwOjdweH0KLnBnRSBidXR0b257bWluLXdpZHRoOjQycHg7cGFkZGluZzo5cHggMDtib3JkZXItcmFkaXVzOjEycHg7',
'YmFja2dyb3VuZDpyZ2JhKDI1NSwyNTUsMjU1LC4xKTtmb250LXdlaWdodDo4MDA7Zm9udC1zaXplOjEzcHg7dHJhbnNpdGlvbjpi',
'YWNrZ3JvdW5kIC4yc30KLnBnRSBidXR0b24ub257YmFja2dyb3VuZDojMmZiODZhO2NvbG9yOiMwNDE3MGN9Ci5wZ1J7d2lkdGg6',
'MTAwJTthY2NlbnQtY29sb3I6IzJmYjg2YTtoZWlnaHQ6MzRweH0KLnBnVnt0ZXh0LWFsaWduOmNlbnRlcjtmb250LXdlaWdodDo4',
'MDA7Zm9udC1zaXplOjE1cHg7bGV0dGVyLXNwYWNpbmc6LjA0ZW19Ci5jb2x7b3ZlcmZsb3c6aGlkZGVufQouY29se3RvdWNoLWFj',
'dGlvbjpub25lfQouc3VibHtwb3NpdGlvbjphYnNvbHV0ZTtpbnNldDowO3otaW5kZXg6NTtkaXNwbGF5OmZsZXg7ZmxleC1kaXJl',
'Y3Rpb246Y29sdW1uO2p1c3RpZnktY29udGVudDpjZW50ZXI7Z2FwOjRweDtwYWRkaW5nOjAgNHB4IDQwcHg7YmFja2dyb3VuZDpy',
'Z2JhKDEyLDEyLDE0LC4xMik7LXdlYmtpdC1iYWNrZHJvcC1maWx0ZXI6Ymx1cigwKTtiYWNrZHJvcC1maWx0ZXI6Ymx1cigwKTtv',
'cGFjaXR5OjA7dHJhbnNpdGlvbjpvcGFjaXR5IC44cyBlYXNlLGJhY2tkcm9wLWZpbHRlciAuOHMgZWFzZSwtd2Via2l0LWJhY2tk',
'cm9wLWZpbHRlciAuOHMgZWFzZX0KLnN1YmwuaW57b3BhY2l0eToxOy13ZWJraXQtYmFja2Ryb3AtZmlsdGVyOmJsdXIoMTRweCk7',
'YmFja2Ryb3AtZmlsdGVyOmJsdXIoMTRweCl9Ci5zdWJsIC5zcntwYWRkaW5nOjEzcHggMnB4O3RleHQtYWxpZ246Y2VudGVyO2Zv',
'bnQtc2l6ZToxM3B4O2ZvbnQtd2VpZ2h0OjgwMDtsZXR0ZXItc3BhY2luZzouMDVlbTt0ZXh0LXRyYW5zZm9ybTp1cHBlcmNhc2U7',
'bGluZS1oZWlnaHQ6MS4yO2NvbG9yOiNmZmY7dGV4dC1zaGFkb3c6MCAycHggMTJweCByZ2JhKDAsMCwwLC43KTtvcGFjaXR5OjA7',
'dHJhbnNmb3JtOnRyYW5zbGF0ZVkoMzRweCk7dHJhbnNpdGlvbjpvcGFjaXR5IC43cyBlYXNlLHRyYW5zZm9ybSAuODVzIGN1Ymlj',
'LWJlemllciguMjIsLjksLjI0LDEpfQouc3VibC5pbiAuc3J7b3BhY2l0eToxO3RyYW5zZm9ybTpub25lfQouc3VibCAuc3IgaXtk',
'aXNwbGF5OmJsb2NrO2ZvbnQtc3R5bGU6bm9ybWFsO2ZvbnQtd2VpZ2h0OjcwMDtjb2xvcjpyZ2JhKDI1NSwyNTUsMjU1LC43Mik7',
'bWFyZ2luLXRvcDozcHg7Zm9udC1zaXplOjEwLjVweDtsZXR0ZXItc3BhY2luZzouMDNlbX0KYDsKZG9jdW1lbnQuaGVhZC5hcHBl',
'bmQoY3NzKTsKfQpjb25zdCBtJD1zPT5kb2N1bWVudC5xdWVyeVNlbGVjdG9yKHMpOwpjb25zdCBtMTBzYXZlPWl0PT57dHJ5e2lk',
'YlB1dChzdHJpcChpdCkpLmNhdGNoKCgpPT57fSl9Y2F0Y2goZSl7fX07CgovKiBvdmVybGF5cyBzaGFyZSB0aGUgYmFjayBidXR0',
'b24gKi8KbGV0IG92T3Blbj1udWxsOwpmdW5jdGlvbiBvdlNob3coZWwpe292T3Blbj1lbDtlbC5jbGFzc0xpc3QuYWRkKCdvcGVu',
'Jyk7aGlzdG9yeS5wdXNoU3RhdGUoey4uLihoaXN0b3J5LnN0YXRlfHx7fSksb3Y6MX0sJycpfQpmdW5jdGlvbiBvdkhpZGUoKXtp',
'Zihvdk9wZW4paGlzdG9yeS5iYWNrKCl9CmFkZEV2ZW50TGlzdGVuZXIoJ3BvcHN0YXRlJywoKT0+e2lmKG92T3Blbil7b3ZPcGVu',
'LmNsYXNzTGlzdC5yZW1vdmUoJ29wZW4nKTtvdk9wZW49bnVsbH1tJCgnI3NoZWV0QmcnKS5jbGFzc0xpc3QucmVtb3ZlKCdvcGVu',
'Jyl9KTsKbSQoJyNtbFNvcnQnKS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsZT0+e2lmKHZpZXchPT0nbXlsaXN0JyllLnN0b3BJ',
'bW1lZGlhdGVQcm9wYWdhdGlvbigpfSx0cnVlKTsKCi8qIC0tLS0gbGluazogZWRpdCBzY2VuZSArIGRvdWJsZSB0YXAgLS0tLSAq',
'Lwpjb25zdCBvcGVuTGluaz1yYXc9PnsKICBsZXQgdT1TdHJpbmcocmF3fHwnJykudHJpbSgpO2lmKCF1KXJldHVybjsKICBpZigh',
'L15bYS16XVthLXowLTkrLi1dKjovaS50ZXN0KHUpKXU9J2h0dHBzOi8vJyt1OwogIGNvbnN0IGE9ZG9jdW1lbnQuY3JlYXRlRWxl',
'bWVudCgnYScpO2EuaHJlZj11O2EudGFyZ2V0PSdfYmxhbmsnO2EucmVsPSdub29wZW5lcic7ZG9jdW1lbnQuYm9keS5hcHBlbmQo',
'YSk7YS5jbGljaygpO2EucmVtb3ZlKCk7Cn07CmxldCB0YXBUPTAsdGFwSWQ9bnVsbDsKZnVuY3Rpb24gdGFwQ2FyZChpZCl7CiAg',
'Y29uc3QgaXQ9YnlJZC5nZXQoaWQpOwogIGlmKCFpdHx8IWl0Lmxpbmspe29wZW5WaWV3ZXIoaWQpO3JldHVybn0KICBpZih0YXBU',
'JiZ0YXBJZD09PWlkKXtjbGVhclRpbWVvdXQodGFwVCk7dGFwVD0wO29wZW5MaW5rKGl0LmxpbmspO3JldHVybn0KICB0YXBJZD1p',
'ZDt0YXBUPXNldFRpbWVvdXQoKCk9Pnt0YXBUPTA7b3BlblZpZXdlcihpZCl9LDI2MCk7Cn0Kd2luZG93Ll9fdGFwQ2FyZD10YXBD',
'YXJkOwpjb25zdCBlZD1kb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtlZC5pZD0nZWRTY2VuZSc7ZWQuY2xhc3NOYW1lPSdt',
'MTBvdic7CmVkLmlubmVySFRNTD0nPGltZyBpZD0iZWRJbWciIGFsdD0iIj48YnV0dG9uIGNsYXNzPSJpYiBpYmsiIGlkPSJlZEJh',
'Y2siIGFyaWEtbGFiZWw9IkJhY2siPjxzdmcgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTUgNWwtNyA3IDcgNyIvPjwv',
'c3ZnPjwvYnV0dG9uPjxidXR0b24gaWQ9ImVkUGx1cyIgYXJpYS1sYWJlbD0iQWRkIGxpbmsiPis8L2J1dHRvbj48ZGl2IGlkPSJl',
'ZEN1ciI+PC9kaXY+PGRpdiBpZD0iZWRQYW5lbCI+PGlucHV0IGlkPSJlZEluIiB0eXBlPSJ1cmwiIHBsYWNlaG9sZGVyPSJQYXN0',
'ZSBhIGxpbmsgb3IgYXBwIGxpbmsiIGF1dG9jb21wbGV0ZT0ib2ZmIiBzcGVsbGNoZWNrPSJmYWxzZSI+PGRpdiBjbGFzcz0ibTEw',
'cm93Ij48YnV0dG9uIGlkPSJlZENsZWFyIj5SZW1vdmU8L2J1dHRvbj48YnV0dG9uIGNsYXNzPSJnbyIgaWQ9ImVkU2F2ZSI+U2F2',
'ZTwvYnV0dG9uPjwvZGl2PjwvZGl2Pic7Cm0kKCcjYXBwJykuYXBwZW5kKGVkKTsKY29uc3QgdkVkaXQ9ZG9jdW1lbnQuY3JlYXRl',
'RWxlbWVudCgnYnV0dG9uJyk7dkVkaXQuY2xhc3NOYW1lPSdpYic7dkVkaXQuaWQ9J3ZFZGl0Jzt2RWRpdC5zZXRBdHRyaWJ1dGUo',
'J2FyaWEtbGFiZWwnLCdFZGl0Jyk7CnZFZGl0LmlubmVySFRNTD0nPHN2ZyB2aWV3Qm94PSIwIDAgMjQgMjQiPjxwYXRoIGQ9Ik00',
'IDIwaDRMMTkgOWwtNC00TDQgMTZ2NHpNMTMuNSA2LjVsNCA0Ii8+PC9zdmc+JzsKbSQoJyN2aWV3ZXInKS5hcHBlbmQodkVkaXQp',
'Owpjb25zdCBlZFNob3c9KCk9Pntjb25zdCBpdD1ieUlkLmdldCh2aWV3SWQpO20kKCcjZWRDdXInKS50ZXh0Q29udGVudD1pdCYm',
'aXQubGluaz9pdC5saW5rOicnO20kKCcjZWRJbicpLnZhbHVlPWl0JiZpdC5saW5rfHwnJ307CnZFZGl0LmFkZEV2ZW50TGlzdGVu',
'ZXIoJ2NsaWNrJywoKT0+e2NvbnN0IGl0PWJ5SWQuZ2V0KHZpZXdJZCk7aWYoIWl0KXJldHVybjttJCgnI2VkSW1nJykuc3JjPWl0',
'LnU7ZWQuY2xhc3NMaXN0LnJlbW92ZSgnZWQnKTtlZFNob3coKTtvdlNob3coZWQpfSk7Cm0kKCcjZWRQbHVzJykub25jbGljaz0o',
'KT0+e2VkLmNsYXNzTGlzdC5hZGQoJ2VkJyk7c2V0VGltZW91dCgoKT0+bSQoJyNlZEluJykuZm9jdXMoKSw2MCl9OwptJCgnI2Vk',
'QmFjaycpLm9uY2xpY2s9KCk9PnttJCgnI2VkSW4nKS5ibHVyKCk7b3ZIaWRlKCl9OwptJCgnI2VkU2F2ZScpLm9uY2xpY2s9KCk9',
'Pntjb25zdCBpdD1ieUlkLmdldCh2aWV3SWQpO2lmKGl0KXtpdC5saW5rPW0kKCcjZWRJbicpLnZhbHVlLnRyaW0oKTttMTBzYXZl',
'KGl0KX10b2FzdChpdCYmaXQubGluaz8nTGluayBzYXZlZCc6J0xpbmsgcmVtb3ZlZCcpO20kKCcjZWRJbicpLmJsdXIoKTtvdkhp',
'ZGUoKX07Cm0kKCcjZWRDbGVhcicpLm9uY2xpY2s9KCk9PnttJCgnI2VkSW4nKS52YWx1ZT0nJzttJCgnI2VkU2F2ZScpLmNsaWNr',
'KCl9OwoKLyogLS0tLSBpbW1lcnNpdmU6IEFsbCBvcHRpb24gLS0tLSAqLwpjb25zdCBfcmlzPXJlbmRlckltbVN1YjsKcmVuZGVy',
'SW1tU3ViPWZ1bmN0aW9uKGspewogIF9yaXMoayk7CiAgY29uc3Qgbj1pdGVtcy5maWx0ZXIoaT0+aS5zZWN0aW9uPT09aykubGVu',
'Z3RoLHVuPWl0ZW1zLmZpbHRlcihpPT5pLnNlY3Rpb249PT1rJiZpLnJhdGluZz09bnVsbCYmIWkubG9jaykubGVuZ3RoOwogIG0k',
'KCcjaW1tU3ViTGlzdCcpLnByZXBlbmQodGlsZSgndGlsZTMgc21hbGwnLCdBbGwnLGNudChuKSwoKT0+e2lmKCF1bil7dG9hc3Qo',
'J0FsbCByYXRlZCBpbiBoZXJlJyk7cmV0dXJufWltbVN0YXJ0KGssJyonKX0pKTsKfTsKCi8qIC0tLS0gbGlicmFyeTogc3dpcGUg',
'dXAgZm9yIHN1YmdlbnJlcywgcmVtZW1iZXJzIHRoZSBsYXN0IG9uZSAtLS0tICovCmxldCBsaWJMYXN0PXt9O3RyeXtsaWJMYXN0',
'PUpTT04ucGFyc2UobG9jYWxTdG9yYWdlLmdldEl0ZW0oJ2xpYi1sYXN0Jyl8fCd7fScpfHx7fX1jYXRjaChlKXt9CmNvbnN0IHNh',
'dmVMYXN0PSgpPT57dHJ5e2xvY2FsU3RvcmFnZS5zZXRJdGVtKCdsaWItbGFzdCcsSlNPTi5zdHJpbmdpZnkobGliTGFzdCkpfWNh',
'dGNoKGUpe319Owpjb25zdCBsYXN0T2Y9az0+e2NvbnN0IHM9bGliTGFzdFtrXXx8bnVsbDtyZXR1cm4gcyYmc3Vic09mKGspLnNv',
'bWUoeD0+eC5pZD09PXMpP3M6bnVsbH07CmNvbnN0IF9ybD1yZW5kZXJMaWJyYXJ5OwpyZW5kZXJMaWJyYXJ5PWZ1bmN0aW9uKCl7',
'CiAgX3JsKCk7CiAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbCgnLmNvbCcpLmZvckVhY2goYz0+ewogICAgY29uc3Qgaz1jLmRh',
'dGFzZXQuayxzPWxhc3RPZihrKSxiPWMucXVlcnlTZWxlY3RvcignYicpOwogICAgaWYoIXMpe2IudGV4dENvbnRlbnQ9U1trXTty',
'ZXR1cm59CiAgICBjb25zdCBsaXN0PXNlY0xpc3QoayxzKSxvbGQ9Yy5xdWVyeVNlbGVjdG9yKCcuYmcnKTtpZihvbGQpb2xkLnJl',
'bW92ZSgpOwogICAgaWYobGlzdC5sZW5ndGgpe2NvbnN0IGltPW5ldyBJbWFnZSgpO2ltLmNsYXNzTmFtZT0nYmcnO2ltLmFsdD0n',
'JztpbS5zcmM9bGlzdFswXS51O2MucHJlcGVuZChpbSl9CiAgICBiLnRleHRDb250ZW50PXN1Yk5hbWUocyl8fFNba107Yy5xdWVy',
'eVNlbGVjdG9yKCdpJykudGV4dENvbnRlbnQ9Y250KGxpc3QubGVuZ3RoKTsKICB9KTsKfTsKY29uc3QgX2FwPWFwcGx5OwphcHBs',
'eT1mdW5jdGlvbih2LHN0KXtfYXAodixzdCk7aWYodj09PSdzZWN0aW9uJyYmY3VyU2VjdGlvbil7bGliTGFzdFtjdXJTZWN0aW9u',
'XT1jdXJTdWJ8fG51bGw7c2F2ZUxhc3QoKX19OwpmdW5jdGlvbiBjbG9zZVN1YmwoYyl7Y29uc3QgbD1jLnF1ZXJ5U2VsZWN0b3Io',
'Jy5zdWJsJyk7aWYoIWwpcmV0dXJuO2wuY2xhc3NMaXN0LnJlbW92ZSgnaW4nKTtzZXRUaW1lb3V0KCgpPT5sLnJlbW92ZSgpLDg1',
'MCl9CmZ1bmN0aW9uIG9wZW5TdWJsKGMpewogIGNvbnN0IGs9Yy5kYXRhc2V0Lms7aWYoYy5xdWVyeVNlbGVjdG9yKCcuc3VibCcp',
'KXJldHVybjsKICBjb25zdCByb3dzPVt7aWQ6bnVsbCxuYW1lOlNba119LC4uLnN1YnNPZihrKS5tYXAoeD0+KHtpZDp4LmlkLG5h',
'bWU6eC5uYW1lfSkpXTsKICBpZihyb3dzLmxlbmd0aDwyKXt0b2FzdCgnTm8gc3ViZ2VucmVzIGluICcrU1trXSsnIHlldCcpO3Jl',
'dHVybn0KICBjb25zdCBsPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO2wuY2xhc3NOYW1lPSdzdWJsJzsKICByb3dzLmZv',
'ckVhY2gocj0+ewogICAgY29uc3QgZD1kb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtkLmNsYXNzTmFtZT0nc3InO2QudGV4',
'dENvbnRlbnQ9ci5uYW1lOwogICAgY29uc3QgaT1kb2N1bWVudC5jcmVhdGVFbGVtZW50KCdpJyk7aS50ZXh0Q29udGVudD1jbnQo',
'c2VjTGlzdChrLHIuaWQpLmxlbmd0aCk7ZC5hcHBlbmQoaSk7CiAgICBkLm9uY2xpY2s9ZT0+e2Uuc3RvcFByb3BhZ2F0aW9uKCk7',
'bGliTGFzdFtrXT1yLmlkO3NhdmVMYXN0KCk7cHVzaCgnc2VjdGlvbicse3NlYzprLHN1YjpyLmlkfSk7c2V0VGltZW91dCgoKT0+',
'Y2xvc2VTdWJsKGMpLDQ1MCl9OwogICAgZC5zdHlsZS50cmFuc2l0aW9uRGVsYXk9KHJvd3MuaW5kZXhPZihyKSo3MCkrJ21zJzts',
'LmFwcGVuZChkKTsKICB9KTsKICBsLm9uY2xpY2s9ZT0+e2Uuc3RvcFByb3BhZ2F0aW9uKCk7aWYoZS50YXJnZXQ9PT1sKWNsb3Nl',
'U3VibChjKX07CiAgYy5hcHBlbmQobCk7cmVxdWVzdEFuaW1hdGlvbkZyYW1lKCgpPT5yZXF1ZXN0QW5pbWF0aW9uRnJhbWUoKCk9',
'PmwuY2xhc3NMaXN0LmFkZCgnaW4nKSkpOwp9CnsKICBjb25zdCBob3N0PW0kKCcuY29sJykucGFyZW50RWxlbWVudDtsZXQgc3c9',
'bnVsbCxzd0F0PTA7CiAgaG9zdC5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsZT0+e2NvbnN0IGM9ZS50YXJnZXQuY2xv',
'c2VzdCgnLmNvbCcpO3N3PWM/e2MseDplLmNsaWVudFgseTplLmNsaWVudFl9Om51bGx9LHRydWUpOwogIGhvc3QuYWRkRXZlbnRM',
'aXN0ZW5lcigncG9pbnRlcm1vdmUnLGU9PnsKICAgIGlmKCFzdylyZXR1cm47Y29uc3QgZHk9ZS5jbGllbnRZLXN3LnksZHg9ZS5j',
'bGllbnRYLXN3Lng7CiAgICBpZihNYXRoLmFicyhkeSk+MjYmJk1hdGguYWJzKGR5KT5NYXRoLmFicyhkeCkpe3N3QXQ9cGVyZm9y',
'bWFuY2Uubm93KCk7ZHk8MD9vcGVuU3VibChzdy5jKTpjbG9zZVN1Ymwoc3cuYyk7c3c9bnVsbH0KICB9LHRydWUpOwogIFsncG9p',
'bnRlcnVwJywncG9pbnRlcmNhbmNlbCddLmZvckVhY2godD0+aG9zdC5hZGRFdmVudExpc3RlbmVyKHQsKCk9Pntzdz1udWxsfSx0',
'cnVlKSk7CiAgaG9zdC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsZT0+ewogICAgaWYocGVyZm9ybWFuY2Uubm93KCktc3dBdDw1',
'MDApe2Uuc3RvcFByb3BhZ2F0aW9uKCk7ZS5wcmV2ZW50RGVmYXVsdCgpO3JldHVybn0KICAgIGNvbnN0IGM9ZS50YXJnZXQuY2xv',
'c2VzdCgnLmNvbCcpO2lmKCFjfHxlLnRhcmdldC5jbG9zZXN0KCcuc3VibCcpKXJldHVybjsKICAgIGNvbnN0IHM9bGFzdE9mKGMu',
'ZGF0YXNldC5rKTtpZihzKXtlLnN0b3BQcm9wYWdhdGlvbigpO3B1c2goJ3NlY3Rpb24nLHtzZWM6Yy5kYXRhc2V0Lmssc3ViOnN9',
'KX0KICB9LHRydWUpOwp9CmlmKHR5cGVvZiBzZXRDdXJTdWI9PT0nZnVuY3Rpb24nKXtjb25zdCBfcz1zZXRDdXJTdWI7c2V0Q3Vy',
'U3ViPWZ1bmN0aW9uKGlkKXtfcyhpZCk7aWYoY3VyU2VjdGlvbil7bGliTGFzdFtjdXJTZWN0aW9uXT1pZHx8bnVsbDtzYXZlTGFz',
'dCgpfX19CgovKiAtLS0tIExvY2sgaXQ6IGxpbmsgKyBjdXN0b20gcHJvZ3Jlc3MsIGxhbmRzIGluIFdhdGNobGlzdCAtLS0tICov',
'CmNvbnN0IGxvY2tCPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO2xvY2tCLmNsYXNzTmFtZT0nZ3AnO2xvY2tCLmlk',
'PSdpbW1Mb2NrJztsb2NrQi50ZXh0Q29udGVudD0nTG9jayBpdCc7CmNvbnN0IGxvY2tQPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQo',
'J2RpdicpO2xvY2tQLmlkPSdsb2NrUGFuZWwnOwpsb2NrUC5pbm5lckhUTUw9JzxpbnB1dCBpZD0ibGtMaW5rIiB0eXBlPSJ1cmwi',
'IHBsYWNlaG9sZGVyPSJBZGQgYSBkZWZhdWx0IGxpbmsgKG9wdGlvbmFsKSIgYXV0b2NvbXBsZXRlPSJvZmYiIHNwZWxsY2hlY2s9',
'ImZhbHNlIj48ZGl2IGNsYXNzPSJtMTByb3ciPjxidXR0b24gaWQ9ImxrQ2FuY2VsIj5DYW5jZWw8L2J1dHRvbj48YnV0dG9uIGNs',
'YXNzPSJnbyIgaWQ9ImxrRG9uZSI+RG9uZTwvYnV0dG9uPjwvZGl2Pic7Cm0kKCcjaW1tQ3RsJykuYXBwZW5kKGxvY2tCLGxvY2tQ',
'KTsKY29uc3QgbG9ja1Jlc2V0PSgpPT57bSQoJyNpbW1DdGwnKS5jbGFzc0xpc3QucmVtb3ZlKCdsaycpO20kKCcjbGtMaW5rJyku',
'dmFsdWU9Jyc7bSQoJyNsa0xpbmsnKS5ibHVyKCl9Owpsb2NrQi5vbmNsaWNrPSgpPT57bSQoJyNpbW1DdGwnKS5jbGFzc0xpc3Qu',
'YWRkKCdsaycpfTsKbSQoJyNsa0NhbmNlbCcpLm9uY2xpY2s9bG9ja1Jlc2V0Owpjb25zdCBfc2M9c2V0Q3RsOwpzZXRDdGw9ZnVu',
'Y3Rpb24ob24pe2lmKCFvbilsb2NrUmVzZXQoKTtfc2Mob24pfTsKCmNvbnN0IGxrPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2Rp',
'dicpO2xrLmlkPSdsa1NldHVwJztsay5jbGFzc05hbWU9J20xMG92JzsKbGsuaW5uZXJIVE1MPSc8YnV0dG9uIGNsYXNzPSJpYiBp',
'YmsiIGlkPSJsa0JhY2siIGFyaWEtbGFiZWw9IkJhY2siPjxzdmcgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTUgNWwt',
'NyA3IDcgNyIvPjwvc3ZnPjwvYnV0dG9uPjxkaXYgY2xhc3M9Im0xMGluIj48ZGl2IGNsYXNzPSJtMTBoIj5TZXQgdXAgcHJvZ3Jl',
'c3M8L2Rpdj48ZGl2IGNsYXNzPSJtMTB0IiBpZD0ibGtUIj48YnV0dG9uIGRhdGEtdD0ibW92aWUiPk1vdmllPC9idXR0b24+PGJ1',
'dHRvbiBkYXRhLXQ9InNob3ciPlNob3c8L2J1dHRvbj48YnV0dG9uIGRhdGEtdD0ibWFuZ2EiPk1hbmdhPC9idXR0b24+PC9kaXY+',
'PGRpdiBpZD0ibGtGIj48L2Rpdj48ZGl2IGNsYXNzPSJtMTByb3ciPjxidXR0b24gY2xhc3M9ImdvIiBpZD0ibGtTYXZlIj5Mb2Nr',
'IGl0IGluPC9idXR0b24+PC9kaXY+PC9kaXY+JzsKbSQoJyNhcHAnKS5hcHBlbmQobGspOwpsZXQgbGtUeXBlPSdzaG93Jyxsa0xp',
'bmtWPScnOwpjb25zdCBudW09cz0+e2NvbnN0IG49cGFyc2VJbnQocywxMCk7cmV0dXJuIG4+MD9uOjB9OwpmdW5jdGlvbiBsa0Zv',
'cm0oKXsKICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKCcjbGtUIGJ1dHRvbicpLmZvckVhY2goYj0+Yi5jbGFzc0xpc3QudG9n',
'Z2xlKCdvbicsYi5kYXRhc2V0LnQ9PT1sa1R5cGUpKTsKICBjb25zdCBmPW0kKCcjbGtGJyk7CiAgY29uc3QgZmxkPShpZCxsYWIs',
'cGgpPT4nPGRpdiBjbGFzcz0ibTEwbCI+JytsYWIrJzwvZGl2PjxpbnB1dCBpZD0iJytpZCsnIiBpbnB1dG1vZGU9IicrKGlkPT09',
'J2xrTCd8fGlkPT09J2xrRSc/J3RleHQnOidudW1lcmljJykrJyIgcGxhY2Vob2xkZXI9IicrcGgrJyIgYXV0b2NvbXBsZXRlPSJv',
'ZmYiPic7CiAgZi5pbm5lckhUTUw9bGtUeXBlPT09J3Nob3cnP2ZsZCgnbGtTJywnSG93IG1hbnkgc2Vhc29ucz8nLCdlLmcuIDMn',
'KStmbGQoJ2xrRScsJ0hvdyBtYW55IGVwaXNvZGVzPyAob25lIG51bWJlciwgb3IgcGVyIHNlYXNvbiBsaWtlIDEyLDEwLDgpJywn',
'ZS5nLiAxMicpCiAgICA6bGtUeXBlPT09J21vdmllJz9mbGQoJ2xrTCcsJ0hvdyBsb25nIGlzIGl0PyAoaDptbSBvciBtaW51dGVz',
'KScsJ2UuZy4gMjoxNScpCiAgICA6ZmxkKCdsa0MnLCdIb3cgbWFueSBjaGFwdGVycz8nLCdlLmcuIDEyMCcpK2ZsZCgnbGtQJywn',
'SG93IG1hbnkgcGFnZXMgaW4gdG90YWw/JywnZS5nLiAyNDAwJyk7Cn0KZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbCgnI2xrVCBi',
'dXR0b24nKS5mb3JFYWNoKGI9PmIub25jbGljaz0oKT0+e2xrVHlwZT1iLmRhdGFzZXQudDtsa0Zvcm0oKX0pOwptJCgnI2xrQmFj',
'aycpLm9uY2xpY2s9KCk9Pntkb2N1bWVudC5hY3RpdmVFbGVtZW50JiZkb2N1bWVudC5hY3RpdmVFbGVtZW50LmJsdXIoKTtvdkhp',
'ZGUoKX07Cm0kKCcjbGtMaW5rJykuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsZT0+e2lmKGUua2V5PT09J0VudGVyJyltJCgn',
'I2xrRG9uZScpLmNsaWNrKCl9KTsKbSQoJyNsa0RvbmUnKS5vbmNsaWNrPSgpPT57CiAgaWYoIWltbUl0ZW0pcmV0dXJuOwogIGxr',
'TGlua1Y9bSQoJyNsa0xpbmsnKS52YWx1ZS50cmltKCk7bSQoJyNsa0xpbmsnKS5ibHVyKCk7CiAgbGtUeXBlPWltbUl0ZW0uc2Vj',
'dGlvbj09PSdtb3ZpZXMnPydtb3ZpZSc6J3Nob3cnO2xrRm9ybSgpO292U2hvdyhsayk7Cn07Cm0kKCcjbGtTYXZlJykub25jbGlj',
'az0oKT0+ewogIGNvbnN0IGl0PWltbUl0ZW07aWYoIWl0KXJldHVybjsKICBjb25zdCBMPXt0eXBlOmxrVHlwZSxhdDpEYXRlLm5v',
'dygpfTsKICBpZihsa1R5cGU9PT0nc2hvdycpewogICAgY29uc3QgU189TWF0aC5tYXgoMSxudW0obSQoJyNsa1MnKS52YWx1ZSl8',
'fDEpOwogICAgY29uc3QgbD1TdHJpbmcobSQoJyNsa0UnKS52YWx1ZSkuc3BsaXQoL1sgLF0rLykubWFwKG51bSkuZmlsdGVyKEJv',
'b2xlYW4pOwogICAgaWYoIWwubGVuZ3RoKXt0b2FzdCgnQWRkIHRoZSBlcGlzb2RlIGNvdW50Jyk7cmV0dXJufQogICAgTC5lcHM9',
'QXJyYXkuZnJvbSh7bGVuZ3RoOlNffSwoXyxpKT0+bC5sZW5ndGg9PT1TXz9sW2ldOmxbMF0pOwogICAgTC5kb25lPUwuZXBzLm1h',
'cChuPT5BcnJheShuKS5maWxsKGZhbHNlKSk7CiAgfWVsc2UgaWYobGtUeXBlPT09J21vdmllJyl7CiAgICBjb25zdCB2PVN0cmlu',
'ZyhtJCgnI2xrTCcpLnZhbHVlKS50cmltKCk7bGV0IG1pbnM9MDsKICAgIGlmKHYuaW5jbHVkZXMoJzonKSl7Y29uc3RbaCxtXT12',
'LnNwbGl0KCc6Jyk7bWlucz1udW0oaCkqNjArbnVtKG0pfWVsc2UgbWlucz1udW0odik7CiAgICBpZighbWlucyl7dG9hc3QoJ0Fk',
'ZCB0aGUgbGVuZ3RoJyk7cmV0dXJufQogICAgTC5sZW49bWlucztMLnBvcz0wOwogIH1lbHNlewogICAgTC5jaD1udW0obSQoJyNs',
'a0MnKS52YWx1ZSk7TC5wZz1udW0obSQoJyNsa1AnKS52YWx1ZSk7CiAgICBpZighTC5jaCYmIUwucGcpe3RvYXN0KCdBZGQgY2hh',
'cHRlcnMgb3IgcGFnZXMnKTtyZXR1cm59CiAgICBMLmNoRG9uZT0wO0wucGdEb25lPTA7CiAgfQogIGl0LmxvY2s9TDtpZihsa0xp',
'bmtWKWl0Lmxpbms9bGtMaW5rVjttMTBzYXZlKGl0KTsKICB0b2FzdCgnTG9ja2VkIGluIFdhdGNobGlzdCcpO292SGlkZSgpO2lt',
'bU5leHQoZmFsc2UpOwp9Owpjb25zdCBfbnI9bmV4dFJhbmRvbTsKbmV4dFJhbmRvbT1mdW5jdGlvbihrLHN1Yil7cmV0dXJuIGRy',
'YXdGcm9tKCdpbW18JytrKyd8Jysoc3VifHwnJyksc2VjTGlzdChrLHN1YikuZmlsdGVyKGk9PmkucmF0aW5nPT1udWxsJiYhaS5s',
'b2NrKSxsYXN0U2hvd24pfTsKCi8qIC0tLS0gV2F0Y2hsaXN0IHNjcmVlbiArIHByb2dyZXNzIG92ZXJsYXkgLS0tLSAqLwpjb25z',
'dCB3bEl0ZW1zPSgpPT5pdGVtcy5maWx0ZXIoaT0+aS5sb2NrJiYhaS53YXRjaGVkKS5zb3J0KChhLGIpPT4oYi5sb2NrLmF0fHww',
'KS0oYS5sb2NrLmF0fHwwKSk7CmNvbnN0IF9tbD1tbEl0ZW1zOwptbEl0ZW1zPWZ1bmN0aW9uKCl7cmV0dXJuIG1sS2luZD09PSd3',
'YXRjaGxpc3QnP3dsSXRlbXMoKTpfbWwoKX07Cm0kKCcjbWxHcmlkJykuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLGU9PnsKICBp',
'ZihtbEtpbmQhPT0nd2F0Y2hsaXN0JylyZXR1cm47CiAgY29uc3QgZD1lLnRhcmdldC5jbG9zZXN0KCcubWknKTtpZighZClyZXR1',
'cm47CiAgZS5zdG9wSW1tZWRpYXRlUHJvcGFnYXRpb24oKTtvcGVuUHJvZyhkLmRhdGFzZXQuaWQpOwp9LHRydWUpOwpjb25zdCBw',
'Zz1kb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtwZy5pZD0ncHJvZyc7cGcuY2xhc3NOYW1lPSdtMTBvdic7CnBnLmlubmVy',
'SFRNTD0nPGltZyBpZD0icGdCZyIgYWx0PSIiPjxidXR0b24gY2xhc3M9ImliIGliayIgaWQ9InBnQmFjayIgYXJpYS1sYWJlbD0i',
'QmFjayI+PHN2ZyB2aWV3Qm94PSIwIDAgMjQgMjQiPjxwYXRoIGQ9Ik0xNSA1bC03IDcgNyA3Ii8+PC9zdmc+PC9idXR0b24+PGRp',
'diBjbGFzcz0ibTEwaW4iPjxpbWcgaWQ9InBnUG9zdGVyIiBhbHQ9IiI+PGRpdiBpZD0icGdCb2R5Ij48L2Rpdj48ZGl2IGNsYXNz',
'PSJtMTByb3ciPjxidXR0b24gaWQ9InBnTGluayI+T3BlbiBsaW5rPC9idXR0b24+PGJ1dHRvbiBjbGFzcz0iZ28iIGlkPSJwZ0Zp',
'biI+RmluaXNoZWQ8L2J1dHRvbj48L2Rpdj48L2Rpdj4nOwptJCgnI2FwcCcpLmFwcGVuZChwZyk7CmxldCBwZ0lkPW51bGwscGdU',
'PTA7CmNvbnN0IHBnU2F2ZT0oKT0+e2NsZWFyVGltZW91dChwZ1QpO3BnVD1zZXRUaW1lb3V0KCgpPT57Y29uc3QgaXQ9YnlJZC5n',
'ZXQocGdJZCk7aWYoaXQpbTEwc2F2ZShpdCl9LDMwMCl9Owpjb25zdCBmbXQ9bT0+TWF0aC5mbG9vcihtLzYwKSsnOicrU3RyaW5n',
'KG0lNjApLnBhZFN0YXJ0KDIsJzAnKTsKZnVuY3Rpb24gcGdEcmF3KCl7CiAgY29uc3QgaXQ9YnlJZC5nZXQocGdJZCksTD1pdCYm',
'aXQubG9jayxiPW0kKCcjcGdCb2R5Jyk7aWYoIUwpcmV0dXJuO2IuaW5uZXJIVE1MPScnOwogIGlmKEwudHlwZT09PSdtb3ZpZScp',
'ewogICAgY29uc3Qgdj1kb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTt2LmNsYXNzTmFtZT0ncGdWJzt2LnRleHRDb250ZW50',
'PWZtdChMLnBvcykrJyAvICcrZm10KEwubGVuKTsKICAgIGNvbnN0IHI9ZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnaW5wdXQnKTty',
'LnR5cGU9J3JhbmdlJztyLmNsYXNzTmFtZT0ncGdSJztyLm1pbj0wO3IubWF4PUwubGVuO3IudmFsdWU9TC5wb3M7CiAgICByLm9u',
'aW5wdXQ9KCk9PntMLnBvcz0rci52YWx1ZTt2LnRleHRDb250ZW50PWZtdChMLnBvcykrJyAvICcrZm10KEwubGVuKTtwZ1NhdmUo',
'KX07CiAgICBiLmFwcGVuZCh2LHIpOwogIH1lbHNlIGlmKEwudHlwZT09PSdzaG93Jyl7CiAgICBMLmVwcy5mb3JFYWNoKChuLHNp',
'KT0+ewogICAgICBjb25zdCBib3g9ZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7Ym94LmNsYXNzTmFtZT0ncGdTJzsKICAg',
'ICAgY29uc3QgaD1kb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtoLmNsYXNzTmFtZT0ncGdTaCc7CiAgICAgIGNvbnN0',
'IHN5bmM9KCk9Pntjb25zdCBjPUwuZG9uZVtzaV0uZmlsdGVyKEJvb2xlYW4pLmxlbmd0aDtoLmlubmVySFRNTD0nPHNwYW4+U2Vh',
'c29uICcrKHNpKzEpKyc8L3NwYW4+PHNwYW4+JytjKycgLyAnK24rJzwvc3Bhbj4nO2JveC5jbGFzc0xpc3QudG9nZ2xlKCdkb25l',
'JyxjPT09bil9OwogICAgICBjb25zdCBFPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO0UuY2xhc3NOYW1lPSdwZ0UnOwog',
'ICAgICBjb25zdCBidG5zPVtdOwogICAgICBmb3IobGV0IGU9MDtlPG47ZSsrKXsKICAgICAgICBjb25zdCB4PWRvY3VtZW50LmNy',
'ZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO3gudGV4dENvbnRlbnQ9ZSsxO3guY2xhc3NMaXN0LnRvZ2dsZSgnb24nLEwuZG9uZVtzaV1b',
'ZV0pOwogICAgICAgIHgub25jbGljaz0oKT0+e0wuZG9uZVtzaV1bZV09IUwuZG9uZVtzaV1bZV07eC5jbGFzc0xpc3QudG9nZ2xl',
'KCdvbicsTC5kb25lW3NpXVtlXSk7c3luYygpO3BnU2F2ZSgpfTsKICAgICAgICBidG5zLnB1c2goeCk7RS5hcHBlbmQoeCk7CiAg',
'ICAgIH0KICAgICAgaC5vbmNsaWNrPSgpPT57Y29uc3QgYWxsPUwuZG9uZVtzaV0uZXZlcnkoQm9vbGVhbik7TC5kb25lW3NpXS5m',
'aWxsKCFhbGwpO2J0bnMuZm9yRWFjaCh4PT54LmNsYXNzTGlzdC50b2dnbGUoJ29uJywhYWxsKSk7c3luYygpO3BnU2F2ZSgpfTsK',
'ICAgICAgc3luYygpO2JveC5hcHBlbmQoaCxFKTtiLmFwcGVuZChib3gpOwogICAgfSk7CiAgfWVsc2V7CiAgICBjb25zdCBtaz0o',
'bGFiLG1heCxrZXkpPT57CiAgICAgIGlmKCFtYXgpcmV0dXJuOwogICAgICBjb25zdCBsPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQo',
'J2RpdicpO2wuY2xhc3NOYW1lPSdtMTBsJztsLnRleHRDb250ZW50PWxhYjsKICAgICAgY29uc3Qgdj1kb2N1bWVudC5jcmVhdGVF',
'bGVtZW50KCdkaXYnKTt2LmNsYXNzTmFtZT0ncGdWJzt2LnRleHRDb250ZW50PUxba2V5XSsnIC8gJyttYXg7CiAgICAgIGNvbnN0',
'IHI9ZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnaW5wdXQnKTtyLnR5cGU9J3JhbmdlJztyLmNsYXNzTmFtZT0ncGdSJztyLm1pbj0w',
'O3IubWF4PW1heDtyLnZhbHVlPUxba2V5XTsKICAgICAgci5vbmlucHV0PSgpPT57TFtrZXldPStyLnZhbHVlO3YudGV4dENvbnRl',
'bnQ9TFtrZXldKycgLyAnK21heDtwZ1NhdmUoKX07CiAgICAgIGIuYXBwZW5kKGwsdixyKTsKICAgIH07CiAgICBtaygnQ2hhcHRl',
'cnMgcmVhZCcsTC5jaCwnY2hEb25lJyk7bWsoJ1BhZ2VzIHJlYWQnLEwucGcsJ3BnRG9uZScpOwogIH0KfQpmdW5jdGlvbiBvcGVu',
'UHJvZyhpZCl7CiAgY29uc3QgaXQ9YnlJZC5nZXQoaWQpO2lmKCFpdHx8IWl0LmxvY2spcmV0dXJuOwogIHBnSWQ9aWQ7bSQoJyNw',
'Z0JnJykuc3JjPWl0LnU7bSQoJyNwZ1Bvc3RlcicpLnNyYz1pdC51OwogIG0kKCcjcGdMaW5rJykuc3R5bGUuZGlzcGxheT1pdC5s',
'aW5rPycnOidub25lJzsKICBwZ0RyYXcoKTtvdlNob3cocGcpOwp9Cm0kKCcjcGdCYWNrJykub25jbGljaz0oKT0+b3ZIaWRlKCk7',
'Cm0kKCcjcGdMaW5rJykub25jbGljaz0oKT0+e2NvbnN0IGl0PWJ5SWQuZ2V0KHBnSWQpO2lmKGl0KW9wZW5MaW5rKGl0Lmxpbmsp',
'fTsKbSQoJyNwZ0ZpbicpLm9uY2xpY2s9KCk9PnsKICBjb25zdCBpdD1ieUlkLmdldChwZ0lkKTtpZighaXQpcmV0dXJuOwogIGl0',
'LndhdGNoZWQ9dHJ1ZTtpdC53YXRjaGVkQXQ9RGF0ZS5ub3coKTttMTBzYXZlKGl0KTt0b2FzdCgnTW92ZWQgdG8gV2F0Y2hlZCcp',
'O292SGlkZSgpOwogIHNldFRpbWVvdXQoKCk9Pnt0cnl7cmVuZGVyTXlMaXN0KCl9Y2F0Y2goZSl7fX0sNTApOwp9Owo='
].join('');
const fs = require('fs');
const path = require('path');
const run = process.env.RUN_NUMBER || '1';
function edit(file, fn) {
  let s = fs.readFileSync(file, 'utf8');
  const out = fn(s);
  if (out === s) console.log('WARN: nothing changed in ' + file);
  fs.writeFileSync(file, out);
}
edit('android/app/build.gradle', s =>
  s.replace(/versionCode \d+/, 'versionCode ' + run)
   .replace(/versionName "[^"]*"/, 'versionName "0.9.' + run + '"'));
edit('android/app/src/main/AndroidManifest.xml', s =>
  s.replace('android:launchMode="singleTask"',
    'android:launchMode="singleTask"\n            android:screenOrientation="portrait"\n            android:windowSoftInputMode="adjustResize"'));

function findFile(dir, name) {
  if (!fs.existsSync(dir)) return null;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { const r = findFile(p, name); if (r) return r; }
    else if (e.name === name) return p;
  }
  return null;
}
try {
  const mf = findFile('android/app/src/main/java', 'MainActivity.java');
  if (mf) {
    const J = [
      'package com.immdeck.app;',
      'import android.os.Build;',
      'import android.os.Bundle;',
      'import android.view.WindowManager;',
      'import androidx.core.view.WindowCompat;',
      'import androidx.core.view.WindowInsetsCompat;',
      'import androidx.core.view.WindowInsetsControllerCompat;',
      'import com.getcapacitor.BridgeActivity;',
      'public class MainActivity extends BridgeActivity {',
      '  @Override public void onCreate(Bundle b) {',
      '    super.onCreate(b);',
      '    if (Build.VERSION.SDK_INT >= 28) {',
      '      WindowManager.LayoutParams lp = getWindow().getAttributes();',
      '      lp.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;',
      '      getWindow().setAttributes(lp);',
      '    }',
      '    fs();',
      '  }',
      '  @Override public void onResume() { super.onResume(); fs(); }',
      '  @Override public void onWindowFocusChanged(boolean f) { super.onWindowFocusChanged(f); if (f) fs(); }',
      '  private void fs() {',
      '    try {',
      '      WindowCompat.setDecorFitsSystemWindows(getWindow(), false);',
      '      WindowInsetsControllerCompat c = WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());',
      '      if (c == null) return;',
      '      c.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);',
      '      c.hide(WindowInsetsCompat.Type.statusBars() | WindowInsetsCompat.Type.navigationBars());',
      '    } catch (Exception e) { }',
      '  }',
      '}',
      ''
    ].join('\n');
    fs.writeFileSync(mf, J);
    console.log('fullscreen written: ' + mf);
  } else console.log('WARN: MainActivity.java not found');
} catch (e) { console.log('WARN fullscreen: ' + e.message); }

function patchHtml(file) {
  if (!fs.existsSync(file)) return;
  let s = fs.readFileSync(file, 'utf8');
  if (s.includes('/*perf-0.9.1*/')) return;
  const rep = (a, b) => { if (s.includes(a)) s = s.replace(a, () => b); else console.log('WARN anchor: ' + a.slice(0, 40)); };
  rep('</style>', [
    '/*perf-0.9.1*/',
    'html,body{overscroll-behavior:none;-webkit-tap-highlight-color:transparent}',
    '.card{backface-visibility:hidden;-webkit-backface-visibility:hidden}',
    '.amb{will-change:opacity;transform:translateZ(0)}',
    '#deck{contain:layout style}',
    '</style>'].join('\n'));
  rep('setTimeout(()=>{sync();warmAmb()},40)', 'idleSync()');
  rep('function go(d){', [
    'let idleT=0;',
    'function idleSync(n=0){',
    '  clearTimeout(idleT);',
    '  idleT=setTimeout(()=>{',
    '    if((dr||busy)&&n<3){idleSync(n+1);return}',
    '    const f=()=>sync().then(()=>setTimeout(warmAmb,80));',
    '    if(window.requestIdleCallback)requestIdleCallback(f,{timeout:300});else f();',
    '  },90);',
    '}',
    'function go(d){'].join('\n'));
  rep('locked=false;warmAmb();', 'locked=false;warmAmb();\n  requestAnimationFrame(()=>requestAnimationFrame(()=>{p=.001;layout();p=0;layout()}));');
  fs.writeFileSync(file, s);
  console.log('perf applied: ' + file);
}
['index.html', 'www/index.html', 'android/app/src/main/assets/public/index.html'].forEach(patchHtml);
/* ---- 0.10: app fixes + features (imm-mod.js is injected into index.html) ---- */
function patchApp(file) {
  if (!fs.existsSync(file)) return;
  let s = fs.readFileSync(file, 'utf8');
  if (s.includes('/*mod-applied*/')) return;
  const rep = (a, b) => { if (s.includes(a)) s = s.replace(a, () => b); else console.log('WARN anchor: ' + a.slice(0, 50)); };
  s = s.replace(/<title>IMMDeck [0-9.]*<\/title>/, '<title>IMMDeck ' + VERSION + '</title>');
  rep('function setAppH(){appH=innerHeight;', 'let maxH=0;function setAppH(){maxH=Math.max(maxH,innerHeight);appH=innerHeight<maxH*.8?maxH:innerHeight;');
  rep('viewId=id;vh0=innerHeight;', 'viewId=id;vh0=appH;');
  rep("  if(document.activeElement===note)note.blur();\n});\n$('#vClose')", "  if(e.target.closest('#vEdit'))return;\n  if(document.activeElement===note){note.blur();return}\n  history.back();\n});\n$('#vClose')");
  rep('openViewer(queue[cur]);return}}', '(window.__tapCard||openViewer)(queue[cur]);return}}');
  rep('watchedAt:it.watchedAt||0});', "watchedAt:it.watchedAt||0,link:it.link||'',lock:it.lock||null});");
  rep("(i.sub||null)===(sub||null)).sort((a,b)=>a.ord-b.ord);", "(sub==='*'||(i.sub||null)===(sub||null))).sort((a,b)=>a.ord-b.ord);");
  rep("mdTile('Watchlist','Coming soon',", "mdTile('Watchlist',(n=>n?n+(n===1?' title':' titles'):'Nothing locked yet')(items.filter(i=>i.lock&&!i.watched).length),");
  const mod = Buffer.from(MOD_B64, 'base64').toString('utf8');
  const end = s.lastIndexOf('})();\n</script>');
  if (end < 0) { console.log('WARN: end anchor missing, mod not injected'); return; }
  s = s.slice(0, end) + '/*mod-applied*/\ntry{\n' + mod + '\n}catch(err){console.log("mod error",err);try{toast("Mod error: "+err.message)}catch(e){}}\n' + s.slice(end);
  fs.writeFileSync(file, s);
  console.log('0.10 mod applied: ' + file);
}
['index.html', 'www/index.html', 'android/app/src/main/assets/public/index.html'].forEach(patchApp);

console.log('patched, build number ' + run);
