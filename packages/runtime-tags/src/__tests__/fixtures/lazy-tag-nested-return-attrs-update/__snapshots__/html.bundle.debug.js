// tags/inner.marko
var inner_default = _template("__tests__/tags/inner.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let focused = 0;
	const focus = _resume_scoped(() => {
		focused++;
	}, "__tests__/tags/inner.marko/fn/$focus#0", $scope0_id);
	_html(`<p>focused ${_text_mark($scope0_id, "#text/0", focused, 2)}</p>`);
	const $return = focus;
	_scope($scope0_id, { focused }, "__tests__/tags/inner.marko", 0, { focused: "1:6" });
	return $return;
});

// child.marko
var child_default = _template("__tests__/child.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $childScope = _peek_scope_id();
	let focus = inner_default({});
	_var($scope0_id, "#scopeOffset/1", $childScope, "__tests__/child.marko/var/focus#0");
	_html(`<span>${_text_mark($scope0_id, "#text/2", input.label, _write_guard($scope0_reason, 0))}</span><button class=focus>focus</button>${_el_mark($scope0_id, "#button/3")}`);
	_script($scope0_id, "__tests__/child.marko/effect#1");
	_scope($scope0_id, {
		focus,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/child.marko", 0, { focus: "1:8" });
});

// template.marko
const $Child_withLoadAssets = withLoadAssets(() => child_default, "__tests__/child.marko", flush, "ready:__tests__/child.marko");
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let mounted = false;
	let n = 0;
	_html(`<button class=mount>mount</button>${_el_mark($scope0_id, "#button/0")}<button class=inc>inc</button>${_el_mark($scope0_id, "#button/1")}`);
	_if(() => {
		if (mounted) {
			const $scope1_id = _scope_id();
			_set_scope_reason(2);
			const $childScope = _peek_scope_id();
			$Child_withLoadAssets({ label: `x${n}` });
			_scope($scope1_id, { "#childScope/1": _existing_scope($childScope) }, "__tests__/template.marko", "7:2");
			return 0;
		}
	}, $scope0_id, "#text/2");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, { n }, "__tests__/template.marko", 0, { n: "4:6" });
}, 1);
