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
_shells({ a: "a !a3;b%b ;<!><!><button class=toggle>toggle</button>" });
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	let open = true;
	const Panel = { content: _content("a2", ({ unit }) => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_set_scope_reason(0);
		const $childScope = _peek_scope_id($scope1_id, "a", 0);
		wrap_default({ content: _content("a1", () => {
			_scope_reason();
			const $scope3_id = _scope_id(), $scope3_page = _page_render();
			_html(`<em>${_text_mark($scope3_id, "a", $global$1.brand + unit, 1, 4, 0)}</em>`);
			_fill_global_subscribe("a0", $scope3_id);
			_scope($scope3_id, { _: $scope3_page && _unfilled_if() && _scope_with_id($scope1_id) });
		}, $scope1_id) });
		_patch_child_end();
		_scope($scope1_id, {
			d: _unfilled_if() && unit,
			a: _existing_scope($childScope)
		});
	}, $scope0_id) };
	_if(() => {
		{
			const $scope2_id = _scope_id();
			_set_scope_reason(0);
			_patch_child(1);
			Panel.content({ unit: "km" });
			_patch_child_end();
			_scope($scope2_id, {});
			return 0;
		}
	}, $scope0_id, "a", 1, 1, 0, 0, 1);
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a3");
	_patch_let($scope0_id, "a4", open);
	_scope($scope0_id, { c: open });
}, 1);
