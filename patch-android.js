// IMMDeck build patch 0.10 - ONE FILE, nothing else needed. Upload it, do not retype.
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
'MDA7Zm9udC1zaXplOjE1cHg7bGV0dGVyLXNwYWNpbmc6LjA0ZW19Ci5jb2x7b3ZlcmZsb3c6aGlkZGVufQouc3VibHtwb3NpdGlv',
'bjphYnNvbHV0ZTtpbnNldDowO3otaW5kZXg6NTtkaXNwbGF5OmZsZXg7ZmxleC1kaXJlY3Rpb246Y29sdW1uO2p1c3RpZnktY29u',
'dGVudDpmbGV4LWVuZDtnYXA6N3B4O3BhZGRpbmc6MTBweCA2cHggMjZweDtiYWNrZ3JvdW5kOnJnYmEoMTAsMTAsMTIsLjgyKTt0',
'cmFuc2Zvcm06dHJhbnNsYXRlWSgxMDAlKTt0cmFuc2l0aW9uOnRyYW5zZm9ybSAuNDVzIHZhcigtLWVhc2UpfQouc3VibC5pbnt0',
'cmFuc2Zvcm06bm9uZX0KLnN1YmwgLnNye3BhZGRpbmc6MTNweCA0cHg7Ym9yZGVyLXJhZGl1czoxNnB4O2JhY2tncm91bmQ6cmdi',
'YSgyNTUsMjU1LDI1NSwuMTIpO3RleHQtYWxpZ246Y2VudGVyO2ZvbnQtc2l6ZToxMnB4O2ZvbnQtd2VpZ2h0OjgwMDtsZXR0ZXIt',
'c3BhY2luZzouMDRlbTt0ZXh0LXRyYW5zZm9ybTp1cHBlcmNhc2U7bGluZS1oZWlnaHQ6MS4yfQouc3VibCAuc3IgaXtkaXNwbGF5',
'OmJsb2NrO2ZvbnQtc3R5bGU6bm9ybWFsO2ZvbnQtd2VpZ2h0OjcwMDtjb2xvcjp2YXIoLS1tdXQpO21hcmdpbi10b3A6M3B4O2Zv',
'bnQtc2l6ZToxMC41cHh9CmA7CmRvY3VtZW50LmhlYWQuYXBwZW5kKGNzcyk7Cn0KY29uc3QgbSQ9cz0+ZG9jdW1lbnQucXVlcnlT',
'ZWxlY3RvcihzKTsKY29uc3QgbTEwc2F2ZT1pdD0+e3RyeXtpZGJQdXQoc3RyaXAoaXQpKS5jYXRjaCgoKT0+e30pfWNhdGNoKGUp',
'e319OwoKLyogb3ZlcmxheXMgc2hhcmUgdGhlIGJhY2sgYnV0dG9uICovCmxldCBvdk9wZW49bnVsbDsKZnVuY3Rpb24gb3ZTaG93',
'KGVsKXtvdk9wZW49ZWw7ZWwuY2xhc3NMaXN0LmFkZCgnb3BlbicpO2hpc3RvcnkucHVzaFN0YXRlKHsuLi4oaGlzdG9yeS5zdGF0',
'ZXx8e30pLG92OjF9LCcnKX0KZnVuY3Rpb24gb3ZIaWRlKCl7aWYob3ZPcGVuKWhpc3RvcnkuYmFjaygpfQphZGRFdmVudExpc3Rl',
'bmVyKCdwb3BzdGF0ZScsKCk9PntpZihvdk9wZW4pe292T3Blbi5jbGFzc0xpc3QucmVtb3ZlKCdvcGVuJyk7b3ZPcGVuPW51bGx9',
'bSQoJyNzaGVldEJnJykuY2xhc3NMaXN0LnJlbW92ZSgnb3BlbicpfSk7Cm0kKCcjbWxTb3J0JykuYWRkRXZlbnRMaXN0ZW5lcign',
'Y2xpY2snLGU9PntpZih2aWV3IT09J215bGlzdCcpZS5zdG9wSW1tZWRpYXRlUHJvcGFnYXRpb24oKX0sdHJ1ZSk7CgovKiAtLS0t',
'IGxpbms6IGVkaXQgc2NlbmUgKyBkb3VibGUgdGFwIC0tLS0gKi8KY29uc3Qgb3Blbkxpbms9cmF3PT57CiAgbGV0IHU9U3RyaW5n',
'KHJhd3x8JycpLnRyaW0oKTtpZighdSlyZXR1cm47CiAgaWYoIS9eW2Etel1bYS16MC05Ky4tXSo6L2kudGVzdCh1KSl1PSdodHRw',
'czovLycrdTsKICBjb25zdCBhPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2EnKTthLmhyZWY9dTthLnRhcmdldD0nX2JsYW5rJzth',
'LnJlbD0nbm9vcGVuZXInO2RvY3VtZW50LmJvZHkuYXBwZW5kKGEpO2EuY2xpY2soKTthLnJlbW92ZSgpOwp9OwpsZXQgdGFwVD0w',
'LHRhcElkPW51bGw7CmZ1bmN0aW9uIHRhcENhcmQoaWQpewogIGNvbnN0IGl0PWJ5SWQuZ2V0KGlkKTsKICBpZighaXR8fCFpdC5s',
'aW5rKXtvcGVuVmlld2VyKGlkKTtyZXR1cm59CiAgaWYodGFwVCYmdGFwSWQ9PT1pZCl7Y2xlYXJUaW1lb3V0KHRhcFQpO3RhcFQ9',
'MDtvcGVuTGluayhpdC5saW5rKTtyZXR1cm59CiAgdGFwSWQ9aWQ7dGFwVD1zZXRUaW1lb3V0KCgpPT57dGFwVD0wO29wZW5WaWV3',
'ZXIoaWQpfSwyNjApOwp9CmNvbnN0IGVkPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO2VkLmlkPSdlZFNjZW5lJztlZC5j',
'bGFzc05hbWU9J20xMG92JzsKZWQuaW5uZXJIVE1MPSc8aW1nIGlkPSJlZEltZyIgYWx0PSIiPjxidXR0b24gY2xhc3M9ImliIGli',
'ayIgaWQ9ImVkQmFjayIgYXJpYS1sYWJlbD0iQmFjayI+PHN2ZyB2aWV3Qm94PSIwIDAgMjQgMjQiPjxwYXRoIGQ9Ik0xNSA1bC03',
'IDcgNyA3Ii8+PC9zdmc+PC9idXR0b24+PGJ1dHRvbiBpZD0iZWRQbHVzIiBhcmlhLWxhYmVsPSJBZGQgbGluayI+KzwvYnV0dG9u',
'PjxkaXYgaWQ9ImVkQ3VyIj48L2Rpdj48ZGl2IGlkPSJlZFBhbmVsIj48aW5wdXQgaWQ9ImVkSW4iIHR5cGU9InVybCIgcGxhY2Vo',
'b2xkZXI9IlBhc3RlIGEgbGluayBvciBhcHAgbGluayIgYXV0b2NvbXBsZXRlPSJvZmYiIHNwZWxsY2hlY2s9ImZhbHNlIj48ZGl2',
'IGNsYXNzPSJtMTByb3ciPjxidXR0b24gaWQ9ImVkQ2xlYXIiPlJlbW92ZTwvYnV0dG9uPjxidXR0b24gY2xhc3M9ImdvIiBpZD0i',
'ZWRTYXZlIj5TYXZlPC9idXR0b24+PC9kaXY+PC9kaXY+JzsKbSQoJyNhcHAnKS5hcHBlbmQoZWQpOwpjb25zdCB2RWRpdD1kb2N1',
'bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTt2RWRpdC5jbGFzc05hbWU9J2liJzt2RWRpdC5pZD0ndkVkaXQnO3ZFZGl0LnNl',
'dEF0dHJpYnV0ZSgnYXJpYS1sYWJlbCcsJ0VkaXQnKTsKdkVkaXQuaW5uZXJIVE1MPSc8c3ZnIHZpZXdCb3g9IjAgMCAyNCAyNCI+',
'PHBhdGggZD0iTTQgMjBoNEwxOSA5bC00LTRMNCAxNnY0ek0xMy41IDYuNWw0IDQiLz48L3N2Zz4nOwptJCgnI3ZpZXdlcicpLmFw',
'cGVuZCh2RWRpdCk7CmNvbnN0IGVkU2hvdz0oKT0+e2NvbnN0IGl0PWJ5SWQuZ2V0KHZpZXdJZCk7bSQoJyNlZEN1cicpLnRleHRD',
'b250ZW50PWl0JiZpdC5saW5rP2l0Lmxpbms6Jyc7bSQoJyNlZEluJykudmFsdWU9aXQmJml0Lmxpbmt8fCcnfTsKdkVkaXQuYWRk',
'RXZlbnRMaXN0ZW5lcignY2xpY2snLCgpPT57Y29uc3QgaXQ9YnlJZC5nZXQodmlld0lkKTtpZighaXQpcmV0dXJuO20kKCcjZWRJ',
'bWcnKS5zcmM9aXQudTtlZC5jbGFzc0xpc3QucmVtb3ZlKCdlZCcpO2VkU2hvdygpO292U2hvdyhlZCl9KTsKbSQoJyNlZFBsdXMn',
'KS5vbmNsaWNrPSgpPT57ZWQuY2xhc3NMaXN0LmFkZCgnZWQnKTtzZXRUaW1lb3V0KCgpPT5tJCgnI2VkSW4nKS5mb2N1cygpLDYw',
'KX07Cm0kKCcjZWRCYWNrJykub25jbGljaz0oKT0+e20kKCcjZWRJbicpLmJsdXIoKTtvdkhpZGUoKX07Cm0kKCcjZWRTYXZlJyku',
'b25jbGljaz0oKT0+e2NvbnN0IGl0PWJ5SWQuZ2V0KHZpZXdJZCk7aWYoaXQpe2l0Lmxpbms9bSQoJyNlZEluJykudmFsdWUudHJp',
'bSgpO20xMHNhdmUoaXQpfXRvYXN0KGl0JiZpdC5saW5rPydMaW5rIHNhdmVkJzonTGluayByZW1vdmVkJyk7bSQoJyNlZEluJyku',
'Ymx1cigpO292SGlkZSgpfTsKbSQoJyNlZENsZWFyJykub25jbGljaz0oKT0+e20kKCcjZWRJbicpLnZhbHVlPScnO20kKCcjZWRT',
'YXZlJykuY2xpY2soKX07CgovKiAtLS0tIGltbWVyc2l2ZTogQWxsIG9wdGlvbiAtLS0tICovCmNvbnN0IF9yaXM9cmVuZGVySW1t',
'U3ViOwpyZW5kZXJJbW1TdWI9ZnVuY3Rpb24oayl7CiAgX3JpcyhrKTsKICBjb25zdCBuPWl0ZW1zLmZpbHRlcihpPT5pLnNlY3Rp',
'b249PT1rKS5sZW5ndGgsdW49aXRlbXMuZmlsdGVyKGk9Pmkuc2VjdGlvbj09PWsmJmkucmF0aW5nPT1udWxsJiYhaS5sb2NrKS5s',
'ZW5ndGg7CiAgbSQoJyNpbW1TdWJMaXN0JykucHJlcGVuZCh0aWxlKCd0aWxlMyBzbWFsbCcsJ0FsbCcsY250KG4pLCgpPT57aWYo',
'IXVuKXt0b2FzdCgnQWxsIHJhdGVkIGluIGhlcmUnKTtyZXR1cm59aW1tU3RhcnQoaywnKicpfSkpOwp9OwoKLyogLS0tLSBsaWJy',
'YXJ5OiBzd2lwZSB1cCBmb3Igc3ViZ2VucmVzLCByZW1lbWJlcnMgdGhlIGxhc3Qgb25lIC0tLS0gKi8KbGV0IGxpYkxhc3Q9e307',
'dHJ5e2xpYkxhc3Q9SlNPTi5wYXJzZShsb2NhbFN0b3JhZ2UuZ2V0SXRlbSgnbGliLWxhc3QnKXx8J3t9Jyl8fHt9fWNhdGNoKGUp',
'e30KY29uc3Qgc2F2ZUxhc3Q9KCk9Pnt0cnl7bG9jYWxTdG9yYWdlLnNldEl0ZW0oJ2xpYi1sYXN0JyxKU09OLnN0cmluZ2lmeShs',
'aWJMYXN0KSl9Y2F0Y2goZSl7fX07CmNvbnN0IGxhc3RPZj1rPT57Y29uc3Qgcz1saWJMYXN0W2tdfHxudWxsO3JldHVybiBzJiZz',
'dWJzT2Yoaykuc29tZSh4PT54LmlkPT09cyk/czpudWxsfTsKY29uc3QgX3JsPXJlbmRlckxpYnJhcnk7CnJlbmRlckxpYnJhcnk9',
'ZnVuY3Rpb24oKXsKICBfcmwoKTsKICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKCcuY29sJykuZm9yRWFjaChjPT57CiAgICBj',
'b25zdCBrPWMuZGF0YXNldC5rLHM9bGFzdE9mKGspLGI9Yy5xdWVyeVNlbGVjdG9yKCdiJyk7CiAgICBpZighcyl7Yi50ZXh0Q29u',
'dGVudD1TW2tdO3JldHVybn0KICAgIGNvbnN0IGxpc3Q9c2VjTGlzdChrLHMpLG9sZD1jLnF1ZXJ5U2VsZWN0b3IoJy5iZycpO2lm',
'KG9sZClvbGQucmVtb3ZlKCk7CiAgICBpZihsaXN0Lmxlbmd0aCl7Y29uc3QgaW09bmV3IEltYWdlKCk7aW0uY2xhc3NOYW1lPSdi',
'Zyc7aW0uYWx0PScnO2ltLnNyYz1saXN0WzBdLnU7Yy5wcmVwZW5kKGltKX0KICAgIGIudGV4dENvbnRlbnQ9c3ViTmFtZShzKXx8',
'U1trXTtjLnF1ZXJ5U2VsZWN0b3IoJ2knKS50ZXh0Q29udGVudD1jbnQobGlzdC5sZW5ndGgpOwogIH0pOwp9Owpjb25zdCBfYXA9',
'YXBwbHk7CmFwcGx5PWZ1bmN0aW9uKHYsc3Qpe19hcCh2LHN0KTtpZih2PT09J3NlY3Rpb24nJiZjdXJTZWN0aW9uKXtsaWJMYXN0',
'W2N1clNlY3Rpb25dPWN1clN1Ynx8bnVsbDtzYXZlTGFzdCgpfX07CmZ1bmN0aW9uIGNsb3NlU3VibChjKXtjb25zdCBsPWMucXVl',
'cnlTZWxlY3RvcignLnN1YmwnKTtpZighbClyZXR1cm47bC5jbGFzc0xpc3QucmVtb3ZlKCdpbicpO3NldFRpbWVvdXQoKCk9Pmwu',
'cmVtb3ZlKCksNDYwKX0KZnVuY3Rpb24gb3BlblN1YmwoYyl7CiAgY29uc3Qgaz1jLmRhdGFzZXQuaztpZihjLnF1ZXJ5U2VsZWN0',
'b3IoJy5zdWJsJykpcmV0dXJuOwogIGNvbnN0IHJvd3M9W3tpZDpudWxsLG5hbWU6U1trXX0sLi4uc3Vic09mKGspLm1hcCh4PT4o',
'e2lkOnguaWQsbmFtZTp4Lm5hbWV9KSldOwogIGlmKHJvd3MubGVuZ3RoPDIpe3RvYXN0KCdObyBzdWJnZW5yZXMgaW4gJytTW2td',
'KycgeWV0Jyk7cmV0dXJufQogIGNvbnN0IGw9ZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7bC5jbGFzc05hbWU9J3N1Ymwn',
'OwogIHJvd3MuZm9yRWFjaChyPT57CiAgICBjb25zdCBkPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO2QuY2xhc3NOYW1l',
'PSdzcic7ZC50ZXh0Q29udGVudD1yLm5hbWU7CiAgICBjb25zdCBpPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2knKTtpLnRleHRD',
'b250ZW50PWNudChzZWNMaXN0KGssci5pZCkubGVuZ3RoKTtkLmFwcGVuZChpKTsKICAgIGQub25jbGljaz1lPT57ZS5zdG9wUHJv',
'cGFnYXRpb24oKTtsaWJMYXN0W2tdPXIuaWQ7c2F2ZUxhc3QoKTtwdXNoKCdzZWN0aW9uJyx7c2VjOmssc3ViOnIuaWR9KTtzZXRU',
'aW1lb3V0KCgpPT5jbG9zZVN1YmwoYyksNDUwKX07CiAgICBsLmFwcGVuZChkKTsKICB9KTsKICBjLmFwcGVuZChsKTtyZXF1ZXN0',
'QW5pbWF0aW9uRnJhbWUoKCk9PnJlcXVlc3RBbmltYXRpb25GcmFtZSgoKT0+bC5jbGFzc0xpc3QuYWRkKCdpbicpKSk7Cn0Kewog',
'IGNvbnN0IGhvc3Q9bSQoJy5jb2wnKS5wYXJlbnRFbGVtZW50O2xldCBzdz1udWxsLHN3QXQ9MDsKICBob3N0LmFkZEV2ZW50TGlz',
'dGVuZXIoJ3BvaW50ZXJkb3duJyxlPT57Y29uc3QgYz1lLnRhcmdldC5jbG9zZXN0KCcuY29sJyk7c3c9Yz97Yyx4OmUuY2xpZW50',
'WCx5OmUuY2xpZW50WX06bnVsbH0sdHJ1ZSk7CiAgaG9zdC5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVybW92ZScsZT0+ewogICAg',
'aWYoIXN3KXJldHVybjtjb25zdCBkeT1lLmNsaWVudFktc3cueSxkeD1lLmNsaWVudFgtc3cueDsKICAgIGlmKE1hdGguYWJzKGR5',
'KT40NCYmTWF0aC5hYnMoZHkpPk1hdGguYWJzKGR4KSoxLjQpe3N3QXQ9cGVyZm9ybWFuY2Uubm93KCk7ZHk8MD9vcGVuU3VibChz',
'dy5jKTpjbG9zZVN1Ymwoc3cuYyk7c3c9bnVsbH0KICB9LHRydWUpOwogIFsncG9pbnRlcnVwJywncG9pbnRlcmNhbmNlbCddLmZv',
'ckVhY2godD0+aG9zdC5hZGRFdmVudExpc3RlbmVyKHQsKCk9Pntzdz1udWxsfSx0cnVlKSk7CiAgaG9zdC5hZGRFdmVudExpc3Rl',
'bmVyKCdjbGljaycsZT0+ewogICAgaWYocGVyZm9ybWFuY2Uubm93KCktc3dBdDw1MDApe2Uuc3RvcFByb3BhZ2F0aW9uKCk7ZS5w',
'cmV2ZW50RGVmYXVsdCgpO3JldHVybn0KICAgIGNvbnN0IGM9ZS50YXJnZXQuY2xvc2VzdCgnLmNvbCcpO2lmKCFjfHxlLnRhcmdl',
'dC5jbG9zZXN0KCcuc3VibCcpKXJldHVybjsKICAgIGNvbnN0IHM9bGFzdE9mKGMuZGF0YXNldC5rKTtpZihzKXtlLnN0b3BQcm9w',
'YWdhdGlvbigpO3B1c2goJ3NlY3Rpb24nLHtzZWM6Yy5kYXRhc2V0Lmssc3ViOnN9KX0KICB9LHRydWUpOwp9CmlmKHR5cGVvZiBz',
'ZXRDdXJTdWI9PT0nZnVuY3Rpb24nKXtjb25zdCBfcz1zZXRDdXJTdWI7c2V0Q3VyU3ViPWZ1bmN0aW9uKGlkKXtfcyhpZCk7aWYo',
'Y3VyU2VjdGlvbil7bGliTGFzdFtjdXJTZWN0aW9uXT1pZHx8bnVsbDtzYXZlTGFzdCgpfX19CgovKiAtLS0tIExvY2sgaXQ6IGxp',
'bmsgKyBjdXN0b20gcHJvZ3Jlc3MsIGxhbmRzIGluIFdhdGNobGlzdCAtLS0tICovCmNvbnN0IGxvY2tCPWRvY3VtZW50LmNyZWF0',
'ZUVsZW1lbnQoJ2J1dHRvbicpO2xvY2tCLmNsYXNzTmFtZT0nZ3AnO2xvY2tCLmlkPSdpbW1Mb2NrJztsb2NrQi50ZXh0Q29udGVu',
'dD0nTG9jayBpdCc7CmNvbnN0IGxvY2tQPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO2xvY2tQLmlkPSdsb2NrUGFuZWwn',
'Owpsb2NrUC5pbm5lckhUTUw9JzxpbnB1dCBpZD0ibGtMaW5rIiB0eXBlPSJ1cmwiIHBsYWNlaG9sZGVyPSJBZGQgYSBkZWZhdWx0',
'IGxpbmsgKG9wdGlvbmFsKSIgYXV0b2NvbXBsZXRlPSJvZmYiIHNwZWxsY2hlY2s9ImZhbHNlIj48ZGl2IGNsYXNzPSJtMTByb3ci',
'PjxidXR0b24gaWQ9ImxrQ2FuY2VsIj5DYW5jZWw8L2J1dHRvbj48YnV0dG9uIGNsYXNzPSJnbyIgaWQ9ImxrRG9uZSI+RG9uZTwv',
'YnV0dG9uPjwvZGl2Pic7Cm0kKCcjaW1tQ3RsJykuYXBwZW5kKGxvY2tCLGxvY2tQKTsKY29uc3QgbG9ja1Jlc2V0PSgpPT57bSQo',
'JyNpbW1DdGwnKS5jbGFzc0xpc3QucmVtb3ZlKCdsaycpO20kKCcjbGtMaW5rJykudmFsdWU9Jyc7bSQoJyNsa0xpbmsnKS5ibHVy',
'KCl9Owpsb2NrQi5vbmNsaWNrPSgpPT57bSQoJyNpbW1DdGwnKS5jbGFzc0xpc3QuYWRkKCdsaycpfTsKbSQoJyNsa0NhbmNlbCcp',
'Lm9uY2xpY2s9bG9ja1Jlc2V0Owpjb25zdCBfc2M9c2V0Q3RsOwpzZXRDdGw9ZnVuY3Rpb24ob24pe2lmKCFvbilsb2NrUmVzZXQo',
'KTtfc2Mob24pfTsKCmNvbnN0IGxrPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO2xrLmlkPSdsa1NldHVwJztsay5jbGFz',
'c05hbWU9J20xMG92JzsKbGsuaW5uZXJIVE1MPSc8YnV0dG9uIGNsYXNzPSJpYiBpYmsiIGlkPSJsa0JhY2siIGFyaWEtbGFiZWw9',
'IkJhY2siPjxzdmcgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTUgNWwtNyA3IDcgNyIvPjwvc3ZnPjwvYnV0dG9uPjxk',
'aXYgY2xhc3M9Im0xMGluIj48ZGl2IGNsYXNzPSJtMTBoIj5TZXQgdXAgcHJvZ3Jlc3M8L2Rpdj48ZGl2IGNsYXNzPSJtMTB0IiBp',
'ZD0ibGtUIj48YnV0dG9uIGRhdGEtdD0ibW92aWUiPk1vdmllPC9idXR0b24+PGJ1dHRvbiBkYXRhLXQ9InNob3ciPlNob3c8L2J1',
'dHRvbj48YnV0dG9uIGRhdGEtdD0ibWFuZ2EiPk1hbmdhPC9idXR0b24+PC9kaXY+PGRpdiBpZD0ibGtGIj48L2Rpdj48ZGl2IGNs',
'YXNzPSJtMTByb3ciPjxidXR0b24gY2xhc3M9ImdvIiBpZD0ibGtTYXZlIj5Mb2NrIGl0IGluPC9idXR0b24+PC9kaXY+PC9kaXY+',
'JzsKbSQoJyNhcHAnKS5hcHBlbmQobGspOwpsZXQgbGtUeXBlPSdzaG93Jyxsa0xpbmtWPScnOwpjb25zdCBudW09cz0+e2NvbnN0',
'IG49cGFyc2VJbnQocywxMCk7cmV0dXJuIG4+MD9uOjB9OwpmdW5jdGlvbiBsa0Zvcm0oKXsKICBkb2N1bWVudC5xdWVyeVNlbGVj',
'dG9yQWxsKCcjbGtUIGJ1dHRvbicpLmZvckVhY2goYj0+Yi5jbGFzc0xpc3QudG9nZ2xlKCdvbicsYi5kYXRhc2V0LnQ9PT1sa1R5',
'cGUpKTsKICBjb25zdCBmPW0kKCcjbGtGJyk7CiAgY29uc3QgZmxkPShpZCxsYWIscGgpPT4nPGRpdiBjbGFzcz0ibTEwbCI+Jyts',
'YWIrJzwvZGl2PjxpbnB1dCBpZD0iJytpZCsnIiBpbnB1dG1vZGU9IicrKGlkPT09J2xrTCd8fGlkPT09J2xrRSc/J3RleHQnOidu',
'dW1lcmljJykrJyIgcGxhY2Vob2xkZXI9IicrcGgrJyIgYXV0b2NvbXBsZXRlPSJvZmYiPic7CiAgZi5pbm5lckhUTUw9bGtUeXBl',
'PT09J3Nob3cnP2ZsZCgnbGtTJywnSG93IG1hbnkgc2Vhc29ucz8nLCdlLmcuIDMnKStmbGQoJ2xrRScsJ0hvdyBtYW55IGVwaXNv',
'ZGVzPyAob25lIG51bWJlciwgb3IgcGVyIHNlYXNvbiBsaWtlIDEyLDEwLDgpJywnZS5nLiAxMicpCiAgICA6bGtUeXBlPT09J21v',
'dmllJz9mbGQoJ2xrTCcsJ0hvdyBsb25nIGlzIGl0PyAoaDptbSBvciBtaW51dGVzKScsJ2UuZy4gMjoxNScpCiAgICA6ZmxkKCds',
'a0MnLCdIb3cgbWFueSBjaGFwdGVycz8nLCdlLmcuIDEyMCcpK2ZsZCgnbGtQJywnSG93IG1hbnkgcGFnZXMgaW4gdG90YWw/Jywn',
'ZS5nLiAyNDAwJyk7Cn0KZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbCgnI2xrVCBidXR0b24nKS5mb3JFYWNoKGI9PmIub25jbGlj',
'az0oKT0+e2xrVHlwZT1iLmRhdGFzZXQudDtsa0Zvcm0oKX0pOwptJCgnI2xrQmFjaycpLm9uY2xpY2s9KCk9Pntkb2N1bWVudC5h',
'Y3RpdmVFbGVtZW50JiZkb2N1bWVudC5hY3RpdmVFbGVtZW50LmJsdXIoKTtvdkhpZGUoKX07Cm0kKCcjbGtMaW5rJykuYWRkRXZl',
'bnRMaXN0ZW5lcigna2V5ZG93bicsZT0+e2lmKGUua2V5PT09J0VudGVyJyltJCgnI2xrRG9uZScpLmNsaWNrKCl9KTsKbSQoJyNs',
'a0RvbmUnKS5vbmNsaWNrPSgpPT57CiAgaWYoIWltbUl0ZW0pcmV0dXJuOwogIGxrTGlua1Y9bSQoJyNsa0xpbmsnKS52YWx1ZS50',
'cmltKCk7bSQoJyNsa0xpbmsnKS5ibHVyKCk7CiAgbGtUeXBlPWltbUl0ZW0uc2VjdGlvbj09PSdtb3ZpZXMnPydtb3ZpZSc6J3No',
'b3cnO2xrRm9ybSgpO292U2hvdyhsayk7Cn07Cm0kKCcjbGtTYXZlJykub25jbGljaz0oKT0+ewogIGNvbnN0IGl0PWltbUl0ZW07',
'aWYoIWl0KXJldHVybjsKICBjb25zdCBMPXt0eXBlOmxrVHlwZSxhdDpEYXRlLm5vdygpfTsKICBpZihsa1R5cGU9PT0nc2hvdycp',
'ewogICAgY29uc3QgU189TWF0aC5tYXgoMSxudW0obSQoJyNsa1MnKS52YWx1ZSl8fDEpOwogICAgY29uc3QgbD1TdHJpbmcobSQo',
'JyNsa0UnKS52YWx1ZSkuc3BsaXQoL1sgLF0rLykubWFwKG51bSkuZmlsdGVyKEJvb2xlYW4pOwogICAgaWYoIWwubGVuZ3RoKXt0',
'b2FzdCgnQWRkIHRoZSBlcGlzb2RlIGNvdW50Jyk7cmV0dXJufQogICAgTC5lcHM9QXJyYXkuZnJvbSh7bGVuZ3RoOlNffSwoXyxp',
'KT0+bC5sZW5ndGg9PT1TXz9sW2ldOmxbMF0pOwogICAgTC5kb25lPUwuZXBzLm1hcChuPT5BcnJheShuKS5maWxsKGZhbHNlKSk7',
'CiAgfWVsc2UgaWYobGtUeXBlPT09J21vdmllJyl7CiAgICBjb25zdCB2PVN0cmluZyhtJCgnI2xrTCcpLnZhbHVlKS50cmltKCk7',
'bGV0IG1pbnM9MDsKICAgIGlmKHYuaW5jbHVkZXMoJzonKSl7Y29uc3RbaCxtXT12LnNwbGl0KCc6Jyk7bWlucz1udW0oaCkqNjAr',
'bnVtKG0pfWVsc2UgbWlucz1udW0odik7CiAgICBpZighbWlucyl7dG9hc3QoJ0FkZCB0aGUgbGVuZ3RoJyk7cmV0dXJufQogICAg',
'TC5sZW49bWlucztMLnBvcz0wOwogIH1lbHNlewogICAgTC5jaD1udW0obSQoJyNsa0MnKS52YWx1ZSk7TC5wZz1udW0obSQoJyNs',
'a1AnKS52YWx1ZSk7CiAgICBpZighTC5jaCYmIUwucGcpe3RvYXN0KCdBZGQgY2hhcHRlcnMgb3IgcGFnZXMnKTtyZXR1cm59CiAg',
'ICBMLmNoRG9uZT0wO0wucGdEb25lPTA7CiAgfQogIGl0LmxvY2s9TDtpZihsa0xpbmtWKWl0Lmxpbms9bGtMaW5rVjttMTBzYXZl',
'KGl0KTsKICB0b2FzdCgnTG9ja2VkIGluIFdhdGNobGlzdCcpO292SGlkZSgpO2ltbU5leHQoZmFsc2UpOwp9Owpjb25zdCBfbnI9',
'bmV4dFJhbmRvbTsKbmV4dFJhbmRvbT1mdW5jdGlvbihrLHN1Yil7cmV0dXJuIGRyYXdGcm9tKCdpbW18JytrKyd8Jysoc3VifHwn',
'Jyksc2VjTGlzdChrLHN1YikuZmlsdGVyKGk9PmkucmF0aW5nPT1udWxsJiYhaS5sb2NrKSxsYXN0U2hvd24pfTsKCi8qIC0tLS0g',
'V2F0Y2hsaXN0IHNjcmVlbiArIHByb2dyZXNzIG92ZXJsYXkgLS0tLSAqLwpjb25zdCB3bEl0ZW1zPSgpPT5pdGVtcy5maWx0ZXIo',
'aT0+aS5sb2NrJiYhaS53YXRjaGVkKS5zb3J0KChhLGIpPT4oYi5sb2NrLmF0fHwwKS0oYS5sb2NrLmF0fHwwKSk7CmNvbnN0IF9t',
'bD1tbEl0ZW1zOwptbEl0ZW1zPWZ1bmN0aW9uKCl7cmV0dXJuIG1sS2luZD09PSd3YXRjaGxpc3QnP3dsSXRlbXMoKTpfbWwoKX07',
'Cm0kKCcjbWxHcmlkJykuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLGU9PnsKICBpZihtbEtpbmQhPT0nd2F0Y2hsaXN0JylyZXR1',
'cm47CiAgY29uc3QgZD1lLnRhcmdldC5jbG9zZXN0KCcubWknKTtpZighZClyZXR1cm47CiAgZS5zdG9wSW1tZWRpYXRlUHJvcGFn',
'YXRpb24oKTtvcGVuUHJvZyhkLmRhdGFzZXQuaWQpOwp9LHRydWUpOwpjb25zdCBwZz1kb2N1bWVudC5jcmVhdGVFbGVtZW50KCdk',
'aXYnKTtwZy5pZD0ncHJvZyc7cGcuY2xhc3NOYW1lPSdtMTBvdic7CnBnLmlubmVySFRNTD0nPGltZyBpZD0icGdCZyIgYWx0PSIi',
'PjxidXR0b24gY2xhc3M9ImliIGliayIgaWQ9InBnQmFjayIgYXJpYS1sYWJlbD0iQmFjayI+PHN2ZyB2aWV3Qm94PSIwIDAgMjQg',
'MjQiPjxwYXRoIGQ9Ik0xNSA1bC03IDcgNyA3Ii8+PC9zdmc+PC9idXR0b24+PGRpdiBjbGFzcz0ibTEwaW4iPjxpbWcgaWQ9InBn',
'UG9zdGVyIiBhbHQ9IiI+PGRpdiBpZD0icGdCb2R5Ij48L2Rpdj48ZGl2IGNsYXNzPSJtMTByb3ciPjxidXR0b24gaWQ9InBnTGlu',
'ayI+T3BlbiBsaW5rPC9idXR0b24+PGJ1dHRvbiBjbGFzcz0iZ28iIGlkPSJwZ0ZpbiI+RmluaXNoZWQ8L2J1dHRvbj48L2Rpdj48',
'L2Rpdj4nOwptJCgnI2FwcCcpLmFwcGVuZChwZyk7CmxldCBwZ0lkPW51bGwscGdUPTA7CmNvbnN0IHBnU2F2ZT0oKT0+e2NsZWFy',
'VGltZW91dChwZ1QpO3BnVD1zZXRUaW1lb3V0KCgpPT57Y29uc3QgaXQ9YnlJZC5nZXQocGdJZCk7aWYoaXQpbTEwc2F2ZShpdCl9',
'LDMwMCl9Owpjb25zdCBmbXQ9bT0+TWF0aC5mbG9vcihtLzYwKSsnOicrU3RyaW5nKG0lNjApLnBhZFN0YXJ0KDIsJzAnKTsKZnVu',
'Y3Rpb24gcGdEcmF3KCl7CiAgY29uc3QgaXQ9YnlJZC5nZXQocGdJZCksTD1pdCYmaXQubG9jayxiPW0kKCcjcGdCb2R5Jyk7aWYo',
'IUwpcmV0dXJuO2IuaW5uZXJIVE1MPScnOwogIGlmKEwudHlwZT09PSdtb3ZpZScpewogICAgY29uc3Qgdj1kb2N1bWVudC5jcmVh',
'dGVFbGVtZW50KCdkaXYnKTt2LmNsYXNzTmFtZT0ncGdWJzt2LnRleHRDb250ZW50PWZtdChMLnBvcykrJyAvICcrZm10KEwubGVu',
'KTsKICAgIGNvbnN0IHI9ZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnaW5wdXQnKTtyLnR5cGU9J3JhbmdlJztyLmNsYXNzTmFtZT0n',
'cGdSJztyLm1pbj0wO3IubWF4PUwubGVuO3IudmFsdWU9TC5wb3M7CiAgICByLm9uaW5wdXQ9KCk9PntMLnBvcz0rci52YWx1ZTt2',
'LnRleHRDb250ZW50PWZtdChMLnBvcykrJyAvICcrZm10KEwubGVuKTtwZ1NhdmUoKX07CiAgICBiLmFwcGVuZCh2LHIpOwogIH1l',
'bHNlIGlmKEwudHlwZT09PSdzaG93Jyl7CiAgICBMLmVwcy5mb3JFYWNoKChuLHNpKT0+ewogICAgICBjb25zdCBib3g9ZG9jdW1l',
'bnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7Ym94LmNsYXNzTmFtZT0ncGdTJzsKICAgICAgY29uc3QgaD1kb2N1bWVudC5jcmVhdGVF',
'bGVtZW50KCdidXR0b24nKTtoLmNsYXNzTmFtZT0ncGdTaCc7CiAgICAgIGNvbnN0IHN5bmM9KCk9Pntjb25zdCBjPUwuZG9uZVtz',
'aV0uZmlsdGVyKEJvb2xlYW4pLmxlbmd0aDtoLmlubmVySFRNTD0nPHNwYW4+U2Vhc29uICcrKHNpKzEpKyc8L3NwYW4+PHNwYW4+',
'JytjKycgLyAnK24rJzwvc3Bhbj4nO2JveC5jbGFzc0xpc3QudG9nZ2xlKCdkb25lJyxjPT09bil9OwogICAgICBjb25zdCBFPWRv',
'Y3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO0UuY2xhc3NOYW1lPSdwZ0UnOwogICAgICBjb25zdCBidG5zPVtdOwogICAgICBm',
'b3IobGV0IGU9MDtlPG47ZSsrKXsKICAgICAgICBjb25zdCB4PWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO3gudGV4',
'dENvbnRlbnQ9ZSsxO3guY2xhc3NMaXN0LnRvZ2dsZSgnb24nLEwuZG9uZVtzaV1bZV0pOwogICAgICAgIHgub25jbGljaz0oKT0+',
'e0wuZG9uZVtzaV1bZV09IUwuZG9uZVtzaV1bZV07eC5jbGFzc0xpc3QudG9nZ2xlKCdvbicsTC5kb25lW3NpXVtlXSk7c3luYygp',
'O3BnU2F2ZSgpfTsKICAgICAgICBidG5zLnB1c2goeCk7RS5hcHBlbmQoeCk7CiAgICAgIH0KICAgICAgaC5vbmNsaWNrPSgpPT57',
'Y29uc3QgYWxsPUwuZG9uZVtzaV0uZXZlcnkoQm9vbGVhbik7TC5kb25lW3NpXS5maWxsKCFhbGwpO2J0bnMuZm9yRWFjaCh4PT54',
'LmNsYXNzTGlzdC50b2dnbGUoJ29uJywhYWxsKSk7c3luYygpO3BnU2F2ZSgpfTsKICAgICAgc3luYygpO2JveC5hcHBlbmQoaCxF',
'KTtiLmFwcGVuZChib3gpOwogICAgfSk7CiAgfWVsc2V7CiAgICBjb25zdCBtaz0obGFiLG1heCxrZXkpPT57CiAgICAgIGlmKCFt',
'YXgpcmV0dXJuOwogICAgICBjb25zdCBsPWRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO2wuY2xhc3NOYW1lPSdtMTBsJzts',
'LnRleHRDb250ZW50PWxhYjsKICAgICAgY29uc3Qgdj1kb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTt2LmNsYXNzTmFtZT0n',
'cGdWJzt2LnRleHRDb250ZW50PUxba2V5XSsnIC8gJyttYXg7CiAgICAgIGNvbnN0IHI9ZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgn',
'aW5wdXQnKTtyLnR5cGU9J3JhbmdlJztyLmNsYXNzTmFtZT0ncGdSJztyLm1pbj0wO3IubWF4PW1heDtyLnZhbHVlPUxba2V5XTsK',
'ICAgICAgci5vbmlucHV0PSgpPT57TFtrZXldPStyLnZhbHVlO3YudGV4dENvbnRlbnQ9TFtrZXldKycgLyAnK21heDtwZ1NhdmUo',
'KX07CiAgICAgIGIuYXBwZW5kKGwsdixyKTsKICAgIH07CiAgICBtaygnQ2hhcHRlcnMgcmVhZCcsTC5jaCwnY2hEb25lJyk7bWso',
'J1BhZ2VzIHJlYWQnLEwucGcsJ3BnRG9uZScpOwogIH0KfQpmdW5jdGlvbiBvcGVuUHJvZyhpZCl7CiAgY29uc3QgaXQ9YnlJZC5n',
'ZXQoaWQpO2lmKCFpdHx8IWl0LmxvY2spcmV0dXJuOwogIHBnSWQ9aWQ7bSQoJyNwZ0JnJykuc3JjPWl0LnU7bSQoJyNwZ1Bvc3Rl',
'cicpLnNyYz1pdC51OwogIG0kKCcjcGdMaW5rJykuc3R5bGUuZGlzcGxheT1pdC5saW5rPycnOidub25lJzsKICBwZ0RyYXcoKTtv',
'dlNob3cocGcpOwp9Cm0kKCcjcGdCYWNrJykub25jbGljaz0oKT0+b3ZIaWRlKCk7Cm0kKCcjcGdMaW5rJykub25jbGljaz0oKT0+',
'e2NvbnN0IGl0PWJ5SWQuZ2V0KHBnSWQpO2lmKGl0KW9wZW5MaW5rKGl0LmxpbmspfTsKbSQoJyNwZ0ZpbicpLm9uY2xpY2s9KCk9',
'PnsKICBjb25zdCBpdD1ieUlkLmdldChwZ0lkKTtpZighaXQpcmV0dXJuOwogIGl0LndhdGNoZWQ9dHJ1ZTtpdC53YXRjaGVkQXQ9',
'RGF0ZS5ub3coKTttMTBzYXZlKGl0KTt0b2FzdCgnTW92ZWQgdG8gV2F0Y2hlZCcpO292SGlkZSgpOwogIHNldFRpbWVvdXQoKCk9',
'Pnt0cnl7cmVuZGVyTXlMaXN0KCl9Y2F0Y2goZSl7fX0sNTApOwp9Owo='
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
  if (s.includes('/*mod-0.10*/')) return;
  const rep = (a, b) => { if (s.includes(a)) s = s.replace(a, () => b); else console.log('WARN anchor: ' + a.slice(0, 50)); };
  rep('<title>IMMDeck 0.09</title>', '<title>IMMDeck 0.10</title>');
  rep('function setAppH(){appH=innerHeight;', 'let maxH=0;function setAppH(){maxH=Math.max(maxH,innerHeight);appH=innerHeight<maxH*.8?maxH:innerHeight;');
  rep('viewId=id;vh0=innerHeight;', 'viewId=id;vh0=appH;');
  rep("  if(document.activeElement===note)note.blur();\n});\n$('#vClose')", "  if(e.target.closest('#vEdit'))return;\n  if(document.activeElement===note){note.blur();return}\n  history.back();\n});\n$('#vClose')");
  rep('openViewer(queue[cur]);return}}', 'tapCard(queue[cur]);return}}');
  rep('watchedAt:it.watchedAt||0});', "watchedAt:it.watchedAt||0,link:it.link||'',lock:it.lock||null});");
  rep("(i.sub||null)===(sub||null)).sort((a,b)=>a.ord-b.ord);", "(sub==='*'||(i.sub||null)===(sub||null))).sort((a,b)=>a.ord-b.ord);");
  rep("mdTile('Watchlist','Coming soon',", "mdTile('Watchlist',(n=>n?n+(n===1?' title':' titles'):'Nothing locked yet')(items.filter(i=>i.lock&&!i.watched).length),");
  const mod = Buffer.from(MOD_B64, 'base64').toString('utf8');
  const end = s.lastIndexOf('})();\n</script>');
  if (end < 0) { console.log('WARN: end anchor missing, mod not injected'); return; }
  s = s.slice(0, end) + '/*mod-0.10*/\ntry{\n' + mod + '\n}catch(err){console.log("mod error",err);try{toast("Mod error: "+err.message)}catch(e){}}\n' + s.slice(end);
  fs.writeFileSync(file, s);
  console.log('0.10 mod applied: ' + file);
}
['index.html', 'www/index.html', 'android/app/src/main/assets/public/index.html'].forEach(patchApp);

console.log('patched, build number ' + run);
