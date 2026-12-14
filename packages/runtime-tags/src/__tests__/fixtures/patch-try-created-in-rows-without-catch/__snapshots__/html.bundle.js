// tags/boom.marko
const $template = "<button> </button>";
const $walks = " D l";
const $setup$1 = [[], ["b0"]];
_shells({ b: "b !b0; D ;<button> </button>" });
var boom_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_label = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let clicked = false;
	_html(`<button>${_text_mark($scope0_id, "b", input.label)}</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b0");
	!_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "b1", $fg__input_label && "e");
	_patch_let($scope0_id, "b2", clicked);
	_scope($scope0_id, {
		e: input.label,
		f: _write_if($scope0_reason, 0) && clicked
	}) || $fg__input_label && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 0));
});

// template.marko
const $setup = [[[
	"Ta",
	"a5",
	"a4"
]]];
_shells({
	a3: [[
		[],
		[],
		["a>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks)};${$template}`],
	a4: "a4",
	a5: "a5;b%;<!><!><!>",
	a: [$setup, ";b%;<!><!><!>"],
	a2: [[[[
		"Ta",
		"a3",
		"",
		"a1"
	]]], ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_items = _client_guard($scope0_reason, 0), $wi__input_items = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_items__closures = /* @__PURE__ */ new Set();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_for_of(input.items, (item) => {
			const $scope3_id = _scope_id();
			const $for_content__item__closures = /* @__PURE__ */ new Set();
			_try($scope3_id, "a", () => {
				_scope_reason();
				const $scope4_id = _scope_id();
				_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
				const $childScope = _peek_scope_id($scope4_id, "a", 0);
				boom_default({ label: item });
				_patch_child_end();
				_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope4_id, "a0", $cg__input_items);
				_subscribe(_unfilled_if($scope0_reason, 0) && $for_content__item__closures, _scope($scope4_id, {
					_: $wi__input_items && _scope_with_id($scope3_id),
					a: _existing_scope($childScope)
				}), $cg__input_items && "a0", 0);
				_resume_branch($scope4_id);
			}, () => {
				_scope_reason();
				_scope_id();
				_html("loading");
			}, void 0, "a1");
			$wi__input_items && _scope($scope3_id, { f: _unfilled_if($scope0_reason, 0) && $for_content__item__closures });
		}, 0, $scope1_id, "a", 1, 1, 1, 0, 0, "a2", $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a6", $cg__input_items);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_items__closures, _scope($scope1_id, { _: $wi__input_items && _scope_with_id($scope0_id) }), $cg__input_items && "a6");
	}, void 0, (err) => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html(`<b>${_text_mark($scope2_id, "a", err.message, 1, 4, 0)}</b>`);
		_scope($scope2_id, {});
	}, 0, "a4", "a5");
	_scope($scope0_id, { e: $wi__input_items && _unfilled_if($scope0_reason, 0) && $input_items__closures });
}, 1);
