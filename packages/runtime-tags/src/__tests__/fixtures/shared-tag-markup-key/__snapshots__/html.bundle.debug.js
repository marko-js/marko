// tags/badge.marko
var badge_default = _template("__tests__/tags/badge.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_name = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $shared = _shared("__tests__/tags/badge.marko_0_#shared#2/shared", ({ key }) => {
		const $scope1_id = _scope_id();
		let count = 0;
		_html(`<output${_attr_class(key)}>${_text_mark($scope1_id, "#text/1", key, $wg__input_name)}: ${_text_mark($scope1_id, "#text/2", count, 2)}</output>${_el_mark($scope1_id, "#output/0", $wg__input_name)}`);
		const $return = count;
		_scope($scope1_id, { "#TagVariableChange": _resume_scoped(function(next) {
			count = next;
		}, "__tests__/tags/badge.marko_1/valueChange", $scope1_id) || void 0 }, "__tests__/tags/badge.marko", "1:2");
		return $return;
	}, { key: input.name }, $scope0_id, "#shared/2");
	let count = _shared_return($shared);
	_shared_var($scope0_id, "#scopeOffset/3", $shared, "__tests__/tags/badge.marko_0_count#7/var");
	_shared_scope($scope0_id, "#shared/2", $shared);
	_html(`<button${_attr_class(`inc-${input.name}`)}>${_text_mark($scope0_id, "#text/1", input.name, $wg__input_name)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/badge.marko_0");
	_scope($scope0_id, { count }, "__tests__/tags/badge.marko", 0, { count: "1:9" });
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	badge_default({ name: "a" });
	badge_default({ name: "b" });
	badge_default({ name: "a" });
}, 1);
