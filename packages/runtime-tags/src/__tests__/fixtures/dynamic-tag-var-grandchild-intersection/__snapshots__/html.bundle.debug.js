// tags/grandchild.marko
var grandchild_default = _template("__tests__/tags/grandchild.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	const $return = {
		n,
		set: _resume_scoped(function(value) {
			n = value;
		}, "__tests__/tags/grandchild.marko/fn/$_return#0", $scope0_id)
	};
	_html(`<span>${_text_mark($scope0_id, "#text/0", n)}</span>`);
	_scope($scope0_id, {}, "__tests__/tags/grandchild.marko", 0);
	return $return;
});

// tags/child.marko
var child_default = _template("__tests__/tags/child.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $childScope = _peek_scope_id();
	let g = grandchild_default({});
	_var($scope0_id, "#scopeOffset/1", $childScope, "__tests__/tags/child.marko/var/g#0");
	const $return = g;
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/tags/child.marko", 0);
	return $return;
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let a = 0;
	let Tag = child_default;
	const $Tag_scope = _peek_scope_id();
	let v = _dynamic_tag($scope0_id, "#text/0", Tag, {}, 0, 0, 1, 1);
	_var($scope0_id, "#scopeOffset/1", $Tag_scope, "__tests__/template.marko/var/v#0");
	_html(`<button class=inc>${_text_mark($scope0_id, "#text/3", a + ":" + v?.n)}</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_scope($scope0_id, {
		a,
		v,
		v_n: v?.n
	}, "__tests__/template.marko", 0, {
		a: "2:6",
		v: "4:9",
		v_n: ["v.n", "4:9"]
	});
}, 1);
