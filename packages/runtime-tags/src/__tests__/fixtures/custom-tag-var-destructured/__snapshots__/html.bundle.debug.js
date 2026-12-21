// tags/child.marko
var child_default = _template("__tests__/tags/child.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 1;
	const $return = {
		count,
		inc: _resume_scoped(function() {
			count++;
		}, "__tests__/tags/child.marko/fn/$_return#0", $scope0_id),
		countChange: _resume_scoped(function(value) {
			count = value;
		}, "__tests__/tags/child.marko/fn/$_return2#1", $scope0_id)
	};
	_html(`<span>child:${_text_mark($scope0_id, "#text/0", count, 2)}</span>`);
	_scope($scope0_id, { count }, "__tests__/tags/child.marko", 0, { count: "1:6" });
	return $return;
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $childScope = _peek_scope_id();
	let { countChange: $countChange, count, inc, missing: $missing } = child_default({});
	_var($scope0_id, "#scopeOffset/1", $childScope, "__tests__/template.marko/var/$pattern#0");
	const missing = void 0 !== $missing ? $missing : "fallback";
	_html(`<button class=inc>inc</button>${_el_mark($scope0_id, "#button/2")}<button class=assign>assign</button>${_el_mark($scope0_id, "#button/3")}<div>${_text_mark($scope0_id, "#text/4", count)}:${_text_mark($scope0_id, "#text/5", missing, 2)}</div>`);
	_script($scope0_id, "__tests__/template.marko/effect/$countChange#1");
	_script($scope0_id, "__tests__/template.marko/effect#2");
	_scope($scope0_id, {
		count,
		$countChange,
		inc,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, {
		count: "1:10",
		$countChange: "3:28",
		inc: "1:17"
	});
}, 1);
