// tags/child.marko
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_content = _write_guard($scope0_reason, 1), $wi__input_content = _write_if($scope0_reason, 1), $wi__input_show = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_content__closures = /* @__PURE__ */ new Set();
	const Wrap = { content: _content("b0", ({ t }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason(), $wg__t = _write_guard($scope1_reason, 0), $wi__t = _write_if($scope1_reason, 0);
		_if(() => {
			if (t) {
				const $scope2_id = _scope_id();
				_dynamic_tag($scope2_id, "a", input.content, {}, 0, 0, $wg__input_content);
				($wi__input_content || $wi__t) && _subscribe($wi__input_content && $input_content__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), "b1", $wg__input_content);
				return 0;
			}
		}, $scope1_id, "a", $wg__t, $wg__t);
		($wi__input_content || $wi__t) && _scope($scope1_id, { _: _scope_with_id($scope0_id) });
	}, $scope0_id) };
	_set_scope_reason(_write_guard($scope0_reason, 2) << 1);
	const $childScope = _peek_scope_id();
	Wrap.content({ t: input.show });
	_write_if($scope0_reason, 0) && _scope($scope0_id, {
		d: $wi__input_show && input.content,
		f: $wi__input_content && $input_content__closures,
		a: $wi__input_show && _existing_scope($childScope)
	});
});

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let show = false;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(34);
	const $childScope = _peek_scope_id();
	child_default({
		show,
		content: _content_resume("a1", () => {
			_scope_reason();
			_scope_id();
			_html("<b>hi</b>");
		}, $scope0_id)
	});
	_script($scope0_id, "a0");
	_scope($scope0_id, {
		c: show,
		b: _existing_scope($childScope)
	});
}, 1);
