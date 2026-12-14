// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	_scope_id();
	const slotId = _id();
	_html(`<html lang=en><head><title>x</title>${_flush_head()}</head><body><div${_attr("id", slotId)}></div>`);
	const $portal_target = `#${slotId}`;
	_portal_body($portal_target, () => {
		_scope_id();
		_html("<span class=teleported>Static</span>");
	});
	_trailers("</body></html>");
}, 1);
