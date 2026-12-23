// tags/child.marko
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_content = _write_guard($scope0_reason, 1), $wi__input_content = _write_if($scope0_reason, 1), $wi__input_show = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_content__closures = new Set();
	const Wrap = { content: _content("__tests__/tags/child.marko/content#0", ({ t }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason(), $wg__t = _write_guard($scope1_reason, 0), $wi__t = _write_if($scope1_reason, 0);
		_if(() => {
			if (t) {
				const $scope2_id = _scope_id();
				_dynamic_tag($scope2_id, "#text/0", input.content, {}, 0, 0, $wg__input_content);
				($wi__input_content || $wi__t) && _subscribe($wi__input_content && $input_content__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/tags/child.marko", "2:4"), "__tests__/tags/child.marko/subscribe/input_content#1", $wg__input_content);
				return 0;
			}
		}, $scope1_id, "#text/0", $wg__t, $wg__t);
		($wi__input_content || $wi__t) && _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/child.marko", "1:2");
	}, $scope0_id) };
	_set_scope_reason(_write_guard($scope0_reason, 2) << 1);
	const $childScope = _peek_scope_id();
	Wrap.content({ t: input.show });
	_write_if($scope0_reason, 0) && _scope($scope0_id, {
		input_content: $wi__input_show && input.content,
		"ClosureScopes:input_content/5": $wi__input_content && $input_content__closures,
		"#childScope/0": $wi__input_show && _existing_scope($childScope)
	}, "__tests__/tags/child.marko", 0, { input_content: ["input.content"] });
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let show = false;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(34);
	const $childScope = _peek_scope_id();
	child_default({
		show,
		content: _content_resume("__tests__/template.marko/content#1", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_html("<b>hi</b>");
		}, $scope0_id)
	});
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		show,
		"#childScope/1": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { show: "1:6" });
}, 1);
