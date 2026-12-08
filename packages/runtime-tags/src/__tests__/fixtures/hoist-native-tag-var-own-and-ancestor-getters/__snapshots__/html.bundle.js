// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $el_getter = _hoist($scope0_id, "a1");
	let x = 1;
	_if(() => {
		{
			const $scope1_id = _scope_id();
			const v = _hoist($scope1_id, "a0");
			_html(`<div></div>${_el_mark($scope1_id, "a")}`);
			_script($scope1_id, "a2");
			_script($scope1_id, "a3");
			_scope($scope1_id, { b: v });
			return 0;
		}
	}, $scope0_id, "a", 1, 0, 0, 0, 1);
	const w = $el_getter;
	_script($scope0_id, "a4", 0);
	_scope($scope0_id, {
		b: x,
		c: w
	});
}, 1);
