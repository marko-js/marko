// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const slotId = _id();
	_html(`<html lang=en><head><title>x</title>${_flush_head()}</head><body><div${_attr("id", slotId)}></div>`);
	const $portal_target = `#${slotId}`;
	_portal_body($portal_target, () => {
		const $scope1_id = _scope_id();
		_html("<span class=teleported>Static</span>");
	}, $scope0_id, "#portal/1");
	_trailers("</body></html>");
}, 1);
