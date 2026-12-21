// tags/child.marko
var child_default = _template("__tests__/tags/child.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $return = "foo";
	return $return;
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const Wrapper = { content: _content("__tests__/template.marko/content#1", (input) => {
		const $scope1_id = _scope_id();
		_scope_reason();
		const $return = input.value;
		return $return;
	}, $scope0_id) };
	let open = false;
	_html(`<button>Toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (open) {
			const $scope2_id = _scope_id();
			let value = child_default({});
			let wrapped = Wrapper.content({ value });
			_html(`<div>Value: ${_escape(wrapped)}</div>`);
			_scope($scope2_id, {}, "__tests__/template.marko", "7:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, 1, 0, 0, 1);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, { open }, "__tests__/template.marko", 0, { open: "5:6" });
}, 1);
