// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 0), $wi__input_label = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const Inner = { content: _content("__tests__/template.marko/content#2", (input) => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason();
		let open = false;
		_html(`<button>toggle</button>${_el_mark($scope2_id, "#button/0")}`);
		_if(() => {
			if (open) {
				const $scope4_id = _scope_id();
				_dynamic_tag($scope4_id, "#text/0", input.content, {}, 0, 0, 0);
				_scope($scope4_id, {}, "__tests__/template.marko", "4:4");
				return 0;
			}
		}, $scope2_id, "#text/1");
		_script($scope2_id, "__tests__/template.marko/effect#3");
		_scope($scope2_id, {
			input_content: input.content,
			open
		}, "__tests__/template.marko", "1:2", {
			input_content: ["input.content", "1:15"],
			open: "2:8"
		});
	}, $scope0_id) };
	const Outer = { content: _content("__tests__/template.marko/content#4", (outer) => {
		const $scope3_id = _scope_id();
		const $Outer_content2__outer_label__closures = new Set();
		const $Outer_content2__outer_content__closures = new Set();
		const $scope3_reason = _scope_reason(), $wg__outer_label = _write_guard($scope3_reason, 0), $wi__outer_label = _write_if($scope3_reason, 0);
		Inner.content({ content: _content_resume("__tests__/template.marko/content#5", () => {
			const $scope5_reason = _scope_reason();
			const $scope5_id = _scope_id();
			_html(`outer ${_text_mark($scope5_id, "#text/0", outer.label, $wg__outer_label * 2)}: `);
			_dynamic_tag($scope5_id, "#text/1", outer.content, {}, 0, 0, 0);
			_subscribe($wi__outer_label && $Outer_content2__outer_label__closures, _scope($scope5_id, { _: _scope_with_id($scope3_id) }, "__tests__/template.marko", "10:4"), "__tests__/template.marko/subscribe/outer_label#6", $wg__outer_label);
		}, $scope3_id) });
		_scope($scope3_id, {
			outer_label: outer.label,
			outer_content: outer.content,
			"ClosureScopes:outer_label/5": $wi__outer_label && $Outer_content2__outer_label__closures
		}, "__tests__/template.marko", "9:2", {
			outer_label: ["outer.label", "9:15"],
			outer_content: ["outer.content", "9:15"]
		});
	}, $scope0_id) };
	_set_scope_reason($wg__input_label << 1);
	const $childScope = _peek_scope_id();
	Outer.content({
		label: input.label,
		content: _content_resume("__tests__/template.marko/content#0", () => {
			const $scope1_reason = _scope_reason();
			const $scope1_id = _scope_id();
			_html(`label: ${_text_mark($scope1_id, "#text/0", input.label, $wg__input_label * 2)}`);
			_subscribe($wi__input_label && $input_label__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "13:2"), "__tests__/template.marko/subscribe/input_label#1", $wg__input_label);
		}, $scope0_id)
	});
	_scope($scope0_id, {
		input_label: input.label,
		"ClosureScopes:input_label/4": $wi__input_label && $input_label__closures,
		"#childScope/0": $wi__input_label && _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { input_label: ["input.label"] });
}, 1);
