// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let show = true;
	let x = 1;
	const MyTag = { content: _content("__tests__/template.marko/content#1", ({ value }) => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason();
		_html(`<div>Hello ${_text_mark($scope2_id, "#text/0", value, 2)}</div>`);
		_scope($scope2_id, {}, "__tests__/template.marko", "4:2");
	}, $scope0_id) };
	_if(() => {
		if (show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(2);
			const $childScope = _peek_scope_id();
			MyTag.content({ value: x });
			_scope($scope1_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", "8:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, 1, 0, 0, 1);
	_html(`<button>${_text_mark($scope0_id, "#text/2", x)}</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, { x }, "__tests__/template.marko", 0, { x: "2:6" });
}, 1);
