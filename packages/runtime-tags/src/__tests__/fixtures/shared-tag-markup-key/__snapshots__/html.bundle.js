// tags/badge.marko
var badge_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_name = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $shared = _shared("b1", ({ key }) => {
		const $scope1_id = _scope_id();
		let count = 0;
		_html(`<output${_attr_class(key)}>${_text_mark($scope1_id, "b", key, $wg__input_name)}: ${_text_mark($scope1_id, "c", count, 2)}</output>${_el_mark($scope1_id, "a", $wg__input_name)}`);
		const $return = count;
		_scope($scope1_id, { U: _resume_scoped(function(next) {
			count = next;
		}, "b0", $scope1_id) || void 0 });
		return $return;
	}, { key: input.name }, $scope0_id, "c");
	let count = _shared_return($shared);
	_shared_var($scope0_id, "d", $shared, "b2");
	_shared_scope($scope0_id, "c", $shared);
	_html(`<button${_attr_class(`inc-${input.name}`)}>${_text_mark($scope0_id, "b", input.name, $wg__input_name)}</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b3");
	_scope($scope0_id, { h: count });
});

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	_scope_id();
	badge_default({ name: "a" });
	badge_default({ name: "b" });
	badge_default({ name: "a" });
}, 1);
