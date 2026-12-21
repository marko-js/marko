// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const Rec = { content: _content("__tests__/template.marko/content#1", (input) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason(), $wg__input_label = _write_guard($scope1_reason, 2), $wi__input_depth__OR__input_label = _write_if($scope1_reason, 0), $wg__input_depth__OR__input_label = _write_guard($scope1_reason, 0);
		_if(() => {
			if (input.depth) {
				const $scope2_id = _scope_id();
				_set_scope_reason($wg__input_depth__OR__input_label << 1 | $wg__input_label << 5);
				const $childScope = _peek_scope_id();
				let child = Rec.content({
					depth: input.depth - 1,
					label: input.label
				});
				$wi__input_depth__OR__input_label && _var($scope2_id, "#scopeOffset/1", $childScope, "__tests__/template.marko/var/child#2");
				_html(`<span>${_text_mark($scope2_id, "#text/2", child, $wg__input_label)}</span>`);
				$wi__input_depth__OR__input_label && _scope($scope2_id, {
					_: _scope_with_id($scope1_id),
					"#childScope/0": _existing_scope($childScope)
				}, "__tests__/template.marko", "2:4");
				return 0;
			}
		}, $scope1_id, "#text/0", $wg__input_depth__OR__input_label, 0);
		const $return = input.label;
		return $return;
	}, $scope0_id) };
	let label = "a";
	Rec.content({
		depth: 1,
		label: "x"
	});
	_set_scope_reason(34);
	const $childScope2 = _peek_scope_id();
	Rec.content({
		depth: 1,
		label
	});
	_html(`<button>${_text_mark($scope0_id, "#text/3", label)}</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		label,
		"#childScope/1": _existing_scope($childScope2)
	}, "__tests__/template.marko", 0, { label: "8:6" });
}, 1);
