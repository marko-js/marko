// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $el_getter = _hoist($scope0_id, "__tests__/template.marko/getter/el#1");
	let x = 1;
	_if(() => {
		if (x) {
			const $scope1_id = _scope_id();
			const $if_content__el_getter = _hoist($scope1_id, "__tests__/template.marko/getter/el#0");
			const v = x && $if_content__el_getter;
			_html(`<div></div>${_el_mark($scope1_id, "#div/0")}`);
			_script($scope1_id, "__tests__/template.marko/effect/v#3");
			_script($scope1_id, "__tests__/template.marko/effect#4");
			_scope($scope1_id, { v }, "__tests__/template.marko", "2:2", { v: "5:10" });
			return 0;
		}
	}, $scope0_id, "#text/0", 1, 0, 0, 0, 1);
	const w = x && $el_getter;
	_script($scope0_id, "__tests__/template.marko/effect/x+w#2", 0);
	_scope($scope0_id, {
		x,
		w
	}, "__tests__/template.marko", 0, {
		x: "1:6",
		w: "8:8"
	});
}, 1);
