// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const Rec = { content: _content("__tests__/template.marko/content#0", (input) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		let n = 0;
		_if(() => {
			if (input.depth) {
				const $scope2_id = _scope_id();
				_set_scope_reason(0);
				const $childScope = _peek_scope_id();
				let child = Rec.content({ depth: input.depth - 1 });
				_var($scope2_id, "#scopeOffset/1", $childScope, "__tests__/template.marko/var/child#2");
				_html(`<span>${_text_mark($scope2_id, "#text/2", child)}</span>`);
				_scope($scope2_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", "3:4");
				return 0;
			}
		}, $scope1_id, "#text/0", 0, 0);
		_html(`<button>${_text_mark($scope1_id, "#text/2", n)}</button>${_el_mark($scope1_id, "#button/1")}`);
		const $return = n;
		_script($scope1_id, "__tests__/template.marko/effect#1");
		_scope($scope1_id, { n }, "__tests__/template.marko", "1:2", { n: "2:8" });
		return $return;
	}, $scope0_id) };
	Rec.content({ depth: 1 });
}, 1);
