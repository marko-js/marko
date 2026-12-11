// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const slotId = _id();
	let open = false;
	_html(`<html lang=en><head><title>x</title>${_flush_head()}</head><body><div${_attr("id", slotId)}></div><button id=toggle>toggle</button>${_el_mark($scope0_id, "b")}`);
	const $portal_target = `#${slotId}`;
	const $portal_mask = _portal_class_item($portal_target, "open", open);
	_portal_resume($scope0_id, "a0", $portal_mask, {
		"S1": $portal_target,
		"S0": $portal_mask
	}, 1);
	_portal_body($portal_target, () => {
		_scope_id();
		_html("<span class=teleported>Static</span>");
	}, $scope0_id, "d");
	_trailers("</body></html>");
	_script($scope0_id, "a1");
	_scope($scope0_id, {
		f: open,
		g: $portal_target
	});
}, 1);
