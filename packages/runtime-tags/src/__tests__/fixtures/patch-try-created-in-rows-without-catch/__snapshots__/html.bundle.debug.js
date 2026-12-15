// tags/boom.marko
const $template$1 = "<button> </button>";
const $walks$1 = " D l";
function fail(label) {
	throw new Error("boom " + label);
}
const $setup$1 = [[], ["__tests__/tags/boom.marko_0"]];
_shells({ "__tests__/tags/boom.marko": "__tests__/tags/boom.marko !__tests__/tags/boom.marko_0; D ;<button> </button>" });
var boom_default = _template("__tests__/tags/boom.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_label = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let clicked = false;
	_html(`<button>${_text_mark($scope0_id, "#text/1", clicked ? fail(input.label) : input.label)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/boom.marko_0");
	!_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/tags/boom.marko_0_input_label#4_clicked#5/setup", $fg__input_label && "input_label");
	_patch_let($scope0_id, "__tests__/tags/boom.marko_0_clicked#5/fill", clicked);
	_scope($scope0_id, {
		input_label: input.label,
		clicked: _write_if($scope0_reason, 0) && clicked
	}, "__tests__/tags/boom.marko", 0, {
		input_label: ["input.label"],
		clicked: "4:6"
	}) || $fg__input_label && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 0));
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[[
	"PatchTryBody:#text/0",
	"__tests__/template.marko_1*content",
	"__tests__/template.marko_2*content"
]]];
_shells({
	"__tests__/template.marko_4*content": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1)};${$template$1}`],
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content",
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content;b%;<!><!><!>",
	"__tests__/template.marko": [$setup, ";b%;<!><!><!>"],
	"__tests__/template.marko_3*shell": [[[[
		"PatchTryBody:#text/0",
		"__tests__/template.marko_4*content",
		"",
		"__tests__/template.marko_5*content"
	]]], ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_items = _client_guard($scope0_reason, 0), $wi__input_items = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_items__closures = new Set();
	_try($scope0_id, "#text/0", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_for_of(input.items, (item) => {
			const $scope3_id = _scope_id();
			const $for_content__item__closures = new Set();
			_try($scope3_id, "#text/0", () => {
				const $scope4_reason = _scope_reason();
				const $scope4_id = _scope_id();
				_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
				const $childScope = _peek_scope_id($scope4_id, "#childScope/0", 0);
				boom_default({ label: item });
				_patch_child_end();
				_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope4_id, "__tests__/template.marko_4_item#3:2/subscribe", $cg__input_items);
				_subscribe(_unfilled_if($scope0_reason, 0) && $for_content__item__closures, _scope($scope4_id, {
					_: $wi__input_items && _scope_with_id($scope3_id),
					"#childScope/0": _existing_scope($childScope)
				}, "__tests__/template.marko", "3:6"), $cg__input_items && "__tests__/template.marko_4_item#3:2/subscribe", 0);
				_resume_branch($scope4_id);
			}, () => {
				_scope_reason();
				const $scope5_id = _scope_id();
				_html("loading");
			}, void 0, "__tests__/template.marko_5*content");
			$wi__input_items && _scope($scope3_id, { "ClosureScopes:item/5": _unfilled_if($scope0_reason, 0) && $for_content__item__closures }, "__tests__/template.marko", "2:4");
		}, 0, $scope1_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko_3*shell", $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_items#0:3/subscribe", $cg__input_items);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_items__closures, _scope($scope1_id, { _: $wi__input_items && _scope_with_id($scope0_id) }, "__tests__/template.marko", "1:2"), $cg__input_items && "__tests__/template.marko_1_input_items#0:3/subscribe");
	}, void 0, (err) => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_html(`<b>${_text_mark($scope2_id, "#text/0", err.message, 1, 4, 0)}</b>`);
		_scope($scope2_id, {}, "__tests__/template.marko", "8:4");
	}, 0, "__tests__/template.marko_2*content", "__tests__/template.marko_1*content");
	_scope($scope0_id, { "ClosureScopes:input_items/4": $wi__input_items && _unfilled_if($scope0_reason, 0) && $input_items__closures }, "__tests__/template.marko", 0);
}, 1);
