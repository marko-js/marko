// tags/wrap.marko
_shells({ b: "b;D%;<div><!></div>" });
var wrap_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div>");
	_dynamic_tag($scope0_id, "a", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</div>");
	_scope($scope0_id, {});
});

// template.marko
_shells({ a: "a !a2;b%b ;<!><!><button class=toggle>toggle</button>" });
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	let open = true;
	_if(() => {
		{
			const $scope1_id = _scope_id();
			const unit = "km";
			_set_scope_reason(0);
			_patch_child(0);
			wrap_default({ content: _content("a1", () => {
				_scope_reason();
				const $scope2_id = _scope_id(), $scope2_page = _page_render();
				_if(() => {
					if ($global$1.brand === "q") {
						const $scope3_id = _scope_id();
						_html(`<em>${_escape("qkm")}</em>`);
						_scope($scope3_id, {});
						return 0;
					} else {
						const $scope4_id = _scope_id();
						_html(`<em>${_escape("other km")}</em>`);
						_scope($scope4_id, {});
						return 1;
					}
				}, $scope2_id, "a", $scope2_page, $scope2_page, 0, 0, 1);
				_fill_global_subscribe("a0", $scope2_id, 1);
				_scope($scope2_id, { _: _scope_with_id($scope1_id) });
			}, $scope1_id) });
			_patch_child_end();
			_scope($scope1_id, { b: $scope0_page && unit });
			return 0;
		}
	}, $scope0_id, "a", 1, 1, 0, 0, 1);
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a2");
	_patch_let($scope0_id, "a3", open);
	_scope($scope0_id, { c: open });
}, 1);
