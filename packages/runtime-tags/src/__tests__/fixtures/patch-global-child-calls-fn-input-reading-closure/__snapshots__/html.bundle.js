// tags/fmt-view.marko
_shells({ b: "b;D ;<em> </em>" });
var fmt_view_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	_html(`<em>${_text_mark($scope0_id, "a", input.fmt($global$1.brand), 1, (2 | $uf__input) << 1, 0)}</em>`);
	_fill_global_subscribe("b0", $scope0_id, _client_guard($scope0_reason, 0));
	_filled_guard($scope0_reason, 0) && _unfilled_if((2 | $uf__input) << 1, 0) && _patch_write($scope0_id, "wc", input, 1);
	_scope($scope0_id, { c: (_unfilled_if($scope0_reason, 0) || _unfilled_if()) && input });
});

// template.marko
_shells({ a: "a !a1;b%b ;<!><!><button class=toggle>toggle</button>" });
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	let open = true;
	_if(() => {
		{
			const $scope1_id = _scope_id();
			const unit = "km";
			_set_scope_reason(0);
			_patch_child(0);
			fmt_view_default({ fmt: _resume_scoped(function(b) {
				return b + unit;
			}, "a0", $scope1_id) });
			_patch_child_end();
			_scope($scope1_id, { b: $scope0_page && unit });
			return 0;
		}
	}, $scope0_id, "a", 1, 1, 0, 0, 1);
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a1");
	_patch_let($scope0_id, "a2", open);
	_scope($scope0_id, { c: open });
}, 1);
