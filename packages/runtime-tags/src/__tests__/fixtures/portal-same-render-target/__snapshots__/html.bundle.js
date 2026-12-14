// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const slotId = _id();
	let show = true;
	_html(`<div${_attr("id", slotId)}></div>`);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			const $portal_target = `#${slotId}`;
			_portal_class($portal_target, "ready");
			_portal_resume($scope1_id, "a0", 1, { "S0": $portal_target }, 0, "S0");
			_portal_body($portal_target, () => {
				_scope_id();
				_html("<span class=inner>Teleported</span>");
			}, $scope1_id, "b");
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "b");
	_html(`<button id=toggle>Toggle</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "a1");
	_scope($scope0_id, {
		d: slotId,
		e: show
	});
}, 1);
