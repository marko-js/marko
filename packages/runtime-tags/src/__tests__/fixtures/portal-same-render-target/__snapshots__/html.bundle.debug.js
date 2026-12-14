// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const slotId = _id();
	let show = true;
	_html(`<div${_attr("id", slotId)}></div>`);
	_if(() => {
		if (show) {
			const $scope1_id = _scope_id();
			const $portal_target = `#${slotId}`;
			_portal_class($portal_target, "ready");
			_portal_resume($scope1_id, "__tests__/template.marko_1_#portal_resume#0/portal", 1, { "Portal:0": $portal_target }, 0, "Portal:0");
			_portal_body($portal_target, () => {
				const $scope2_id = _scope_id();
				_html("<span class=inner>Teleported</span>");
			}, $scope1_id, "#portal/1");
			_scope($scope1_id, {}, "__tests__/template.marko", "4:2");
			return 0;
		}
	}, $scope0_id, "#text/1");
	_html(`<button id=toggle>Toggle</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {
		slotId,
		show
	}, "__tests__/template.marko", 0, {
		slotId: "1:5",
		show: "2:6"
	});
}, 1);
