// tags/child.marko
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 0), $wi__input_label = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	({ content: _content("b1", ({ x }) => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<i>${_text_mark($scope1_id, "a", input.label, $wg__input_label)}</i>`);
		const Inner = { content: _content("b0", ({ p }) => {
			const $scope2_id = _scope_id();
			const $scope2_reason = _scope_reason();
			_html(`<b>${_text_mark($scope2_id, "a", x + p, _write_guard($scope2_reason, 0))}</b>`);
			_write_if($scope2_reason, 0) && _scope($scope2_id, { _: _scope_with_id($scope1_id) });
		}, $scope1_id) };
		_set_scope_reason($wg__input_label << 1);
		const $childScope = _peek_scope_id();
		Inner.content({ p: input.label });
		$wi__input_label && _subscribe($input_label__closures, _scope($scope1_id, {
			e: x,
			_: _scope_with_id($scope0_id),
			b: _existing_scope($childScope)
		}), "b2", $wg__input_label);
	}, $scope0_id) }).content({ x: 1 });
	$wi__input_label && _scope($scope0_id, { e: $input_label__closures });
});

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	_set_scope_reason(2);
	const $childScope = _peek_scope_id();
	child_default({ label: n });
	_html(`<button>inc</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a0");
	_scope($scope0_id, {
		c: n,
		a: _existing_scope($childScope)
	});
}, 1);
