// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_w = _write_guard($scope0_reason, 3), $wg__input_on = _write_guard($scope0_reason, 2), $wi__input_w = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id();
	let $input_w__closures;
	_if(() => {
		if (input.on) {
			const $scope1_id = _scope_id();
			$input_w__closures ||= new Set();
			let k = input.n;
			const Panel = { content: _content("__tests__/template.marko/content#1", ({ open }) => {
				const $scope2_id = _scope_id();
				const $scope2_reason = _scope_reason();
				_if(() => {
					if (open) {
						const $scope3_id = _scope_id();
						_html(`<p>${_text_mark($scope3_id, "#text/0", input.w, $wg__input_w)}</p>`);
						_subscribe($wi__input_w && $input_w__closures, _scope($scope3_id, { _: _scope_with_id($scope2_id) }, "__tests__/template.marko", "3:28"), "__tests__/template.marko/subscribe/input_w#2", $wg__input_w);
						return 0;
					}
				}, $scope2_id, "#text/0", 1, 1, 0, 0, 1);
				_scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "3:4");
			}, $scope1_id) };
			_set_scope_reason(2);
			const $childScope = _peek_scope_id();
			Panel.content({ open: k });
			_html(`<button>x</button>${_el_mark($scope1_id, "#button/1")}`);
			_script($scope1_id, "__tests__/template.marko/effect#0");
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "1:2");
			return 0;
		}
	}, $scope0_id, "#text/0", _write_guard($scope0_reason, 0), $wg__input_on);
	_scope($scope0_id, {
		input_n: _write_if($scope0_reason, 2) && input.n,
		input_w: ($wg__input_on || $input_w__closures) && input.w,
		"ClosureScopes:input_w/7": $wi__input_w && $input_w__closures
	}, "__tests__/template.marko", 0, {
		input_n: ["input.n"],
		input_w: ["input.w"]
	});
}, 1);
