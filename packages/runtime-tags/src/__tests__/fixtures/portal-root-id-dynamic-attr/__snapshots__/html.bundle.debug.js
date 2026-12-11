// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const slotId = _id();
	let open = false;
	_html(`<html lang=en><head><title>x</title>${_flush_head()}</head><body><div${_attr("id", slotId)}></div><button id=toggle>toggle</button>${_el_mark($scope0_id, "#button/1")}`);
	const $portal_target = `#${slotId}`;
	const $portal_mask = _portal_class_item($portal_target, "open", open);
	_portal_resume($scope0_id, "__tests__/template.marko_0_#portal_resume#2/portal", $portal_mask, {
		"Portal:1": $portal_target,
		"Portal:0": $portal_mask
	}, 1);
	_portal_body($portal_target, () => {
		const $scope1_id = _scope_id();
		_html("<span class=teleported>Static</span>");
	}, $scope0_id, "#portal/3");
	_trailers("</body></html>");
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {
		open,
		$portal_target
	}, "__tests__/template.marko", 0, {
		open: "2:6",
		$portal_target: 0
	});
}, 1);
