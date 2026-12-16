// tags/modal.marko
var modal_default = _template("__tests__/tags/modal.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $portal_mask = _portal_class_item("body", "active", input.open);
	_portal_resume($scope0_id, "__tests__/tags/modal.marko_0_#portal_resume#0/portal", $portal_mask, { "Portal:0": $portal_mask }, _write_guard($scope0_reason, 0));
	const $return = input.open;
	_write_if($scope0_reason, 0) && _scope($scope0_id, {}, "__tests__/tags/modal.marko", 0);
	return $return;
});

// tags/sibling.marko
var sibling_default = _template("__tests__/tags/sibling.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_open__OR__input_show = _write_guard($scope0_reason, 0), $wi__input_open__OR__input_show = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_if(() => {
		if (!input.open && input.show) {
			const $scope1_id = _scope_id();
			_portal_class("body", "active");
			_portal_resume($scope1_id, "__tests__/tags/sibling.marko_1_#portal_resume#0/portal", 1);
			$wi__input_open__OR__input_show && _scope($scope1_id, {}, "__tests__/tags/sibling.marko", "1:2");
			return 0;
		}
	}, $scope0_id, "#text/0", $wg__input_open__OR__input_show, $wg__input_open__OR__input_show);
	$wi__input_open__OR__input_show && _scope($scope0_id, {
		input_open: _write_if($scope0_reason, 2) && input.open,
		input_show: _write_if($scope0_reason, 1) && input.show
	}, "__tests__/tags/sibling.marko", 0, {
		input_open: ["input.open"],
		input_show: ["input.show"]
	});
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let open = false;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	const $inputshowModal_scope = _peek_scope_id();
	let m = _dynamic_tag($scope0_id, "#text/1", input.show && modal_default, { open }, 0, 0, 1, 1);
	_var($scope0_id, "#scopeOffset/2", $inputshowModal_scope, "__tests__/template.marko_0_m#10/var");
	_html(`<output>${_text_mark($scope0_id, "#text/3", m)}</output>`);
	_set_scope_reason(10 | _write_guard($scope0_reason, 0) << 5);
	const $childScope = _peek_scope_id();
	sibling_default({
		open,
		show: input.show
	});
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {
		input_show: input.show,
		open,
		"#childScope/4": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, {
		input_show: ["input.show"],
		open: "2:6"
	});
}, 1);
