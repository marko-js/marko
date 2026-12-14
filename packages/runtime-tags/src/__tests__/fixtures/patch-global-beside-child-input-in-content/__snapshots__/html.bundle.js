// tags/wrap.marko
const $template = "<div><!></div>";
const $setup$1 = [[]];
_shells({ c: "c;D%;<div><!></div>" });
var wrap_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div>");
	_dynamic_tag($scope0_id, "a", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</div>");
	_scope($scope0_id, {});
});

// tags/panel.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({
	b2: "b2;D ;<em> </em>",
	b: [$setup, `;${((_w0) => `/${_w0}&`)("D%l")};${$template}`]
});
var panel_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_unit = _client_guard($scope0_reason, 0), $ui__input_unit = _unfilled_if($scope0_reason, 0), $uf__input_unit = _updates_from($scope0_reason, 0), $wi__input_unit = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_unit__closures = /* @__PURE__ */ new Set();
	const $global$1 = $global();
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	wrap_default({ content: _content("b2", () => {
		_scope_reason();
		const $scope1_id = _scope_id(), $scope1_page = _page_render();
		_html(`<em>${_text_mark($scope1_id, "a", $global$1.brand + input.unit, 1, (2 | $uf__input_unit) << 1, 0)}</em>`);
		_fill_global_subscribe("b0", $scope1_id, $cg__input_unit);
		$cg__input_unit && _patch_render($scope1_id, "b1");
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_unit__closures, _scope($scope1_id, { _: ($scope1_page && _unfilled_if() || $wi__input_unit) && _scope_with_id($scope0_id) }), $cg__input_unit && "b1");
	}, $scope0_id, 0) });
	_patch_child_end();
	_filled_guard($scope0_reason, 0) && _unfilled_if((2 | $uf__input_unit) << 1, 0) && _patch_write($scope0_id, "wd", input.unit, 1);
	_scope($scope0_id, {
		d: ($ui__input_unit || _unfilled_if()) && input.unit,
		e: $wi__input_unit && $ui__input_unit && $input_unit__closures,
		a: _existing_scope($childScope)
	});
});

// template.marko
_shells({ a: "a !a0;b%b ;<!><!><button class=toggle>toggle</button>" });
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let open = true;
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_set_scope_reason(0);
			_patch_child(0);
			panel_default({ unit: "km" });
			_patch_child_end();
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "a", 1, 1, 0, 0, 1);
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", open);
	_scope($scope0_id, { c: open });
}, 1);
