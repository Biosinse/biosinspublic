export const contactEmail='support@biosins.com';
export const emailLink=(subject,body='')=>'mailto:'+contactEmail+'?subject='+encodeURIComponent(subject)+(body?'&amp;body='+encodeURIComponent(body):'');
