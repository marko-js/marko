// tags/modal.marko
var modal_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $portal_mask = _portal_class_item("body", "active", input.open);
	_portal_resume($scope0_id, "b0", $portal_mask, { "S0": $portal_mask }, _write_guard($scope0_reason, 0));
	const $return = input.open;
	_write_if($scope0_reason, 0) && _scope($scope0_id, {});
	return $return;
});

// tags/sibling.marko
var sibling_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_open__OR__input_show = _write_guard($scope0_reason, 0), $wi__input_open__OR__input_show = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_if(() => {
		if (!input.open && input.show) {
			const $scope1_id = _scope_id();
			_portal_class("body", "active");
			_portal_resume($scope1_id, "c0", 1);
			$wi__input_open__OR__input_show && _scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "a", $wg__input_open__OR__input_show, $wg__input_open__OR__input_show);
	$wi__input_open__OR__input_show && _scope($scope0_id, {
		d: _write_if($scope0_reason, 2) && input.open,
		e: _write_if($scope0_reason, 1) && input.show
	});
});

// template.marko
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let open = false;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "a")}`);
	const $inputshowModal_scope = _peek_scope_id();
	let m = _dynamic_tag($scope0_id, "b", input.show && modal_default, { open });
	_var($scope0_id, "c", $inputshowModal_scope, "a0");
	_html(`<output>${_text_mark($scope0_id, "d", m)}</output>`);
	_set_scope_reason(10 | _write_guard($scope0_reason, 0) << 5);
	const $childScope = _peek_scope_id();
	sibling_default({
		open,
		show: input.show
	});
	_script($scope0_id, "a1");
	_scope($scope0_id, {
		h: input.show,
		i: open,
		e: _existing_scope($childScope)
	});
}, 1);
