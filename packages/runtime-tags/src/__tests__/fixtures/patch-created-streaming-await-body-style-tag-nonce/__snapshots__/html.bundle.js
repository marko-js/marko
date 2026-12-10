// tags/holder.marko
const $template = "<!><!><!>";
const $setup$1 = [[[
	"Ta",
	"b4",
	"",
	"b6"
]]];
_shells({
	b3: "b3 Q=a; bD ;<style></style><p class=zStream> </p>",
	b4: "b4; ;<section></section>",
	b: [$setup$1, ";b%;<!><!><!>"],
	b2: [[[["Pa", "b3"]]], ";b%;<!><!><!>"]
});
var holder_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_tint = _client_guard($scope0_reason, 2), $wg__input_items = _write_guard($scope0_reason, 1), $wg__input_tint = _write_guard($scope0_reason, 2), $ui__input_items = _unfilled_if($scope0_reason, 1), $wi__input_items__OR__input_tint = _write_if($scope0_reason, 0), $cg__input_items = _client_guard($scope0_reason, 1), $ui__input_tint = _unfilled_if($scope0_reason, 2), $wi__input_items = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_tint__closures = /* @__PURE__ */ new Set();
	const $input_items__closures = /* @__PURE__ */ new Set();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html("<section>");
		_for_of(input.items, (item) => {
			const $scope2_id = _scope_id();
			_await($scope2_id, "a", item.promise, (value) => {
				const $scope3_id = _scope_id();
				_html(`${_style_html(`${_escape_style_value(input.tint, $scope3_id, "a", "--M_b0", $scope0_reason, 2)};`)}${_el_mark($scope3_id, "a", $wg__input_tint)}<p class=zStream>${_text_mark($scope3_id, "b", value, $wg__input_items, $scope0_reason, 1)}</p>`);
				_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope3_id, "b1", $cg__input_tint);
				_subscribe(_unfilled_if($scope0_reason, 2) && $input_tint__closures, _scope($scope3_id, {}), $cg__input_tint && "b1", $wg__input_items || $wg__input_tint);
				$wg__input_items || $wg__input_tint || _resume_branch($scope3_id);
			}, 1, 0, 0, 0, $scope0_reason, 1);
			$wi__input_items__OR__input_tint && _scope($scope2_id, { _: _scope_with_id($scope1_id) });
		}, "id", $scope1_id, "a", 1, 1, 1, 0, 0, "b2", $scope0_reason, 1);
		_html(`</section>${_el_mark($scope1_id, "a")}`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "b5", $cg__input_items);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_items__closures, _scope($scope1_id, { _: $wi__input_items__OR__input_tint && _scope_with_id($scope0_id) }), $cg__input_items && "b5");
	}, () => {
		_scope_reason();
		_scope_id();
		_html("loading");
	}, void 0, "b6");
	_scope($scope0_id, {
		e: $wi__input_items && ($ui__input_items || $ui__input_tint) && input.tint,
		g: _write_if($scope0_reason, 2) && ($ui__input_tint || $ui__input_items) && $input_tint__closures,
		f: $wi__input_items && $ui__input_items && $input_items__closures
	}) || _filled_guard($scope0_reason, 2) && $ui__input_items && _patch_write($scope0_id, "xe", input.tint, !_server_guard($scope0_reason, 2)) && $cg__input_items && _patch_subscribers($scope0_id, "b7", "e");
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 1) << 3 | _updates_from($scope0_reason, 2) << 5);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	holder_default({
		items: input.items,
		tint: input.tint
	});
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
