// tags/child.marko
const $template$1 = "<button class=hold>hold <!></button>";
const $walks$1 = " Db%l";
const $setup$1 = [[], ["__tests__/tags/child.marko/effect#0"]];
_shells({ "__tests__/tags/child.marko": "__tests__/tags/child.marko !__tests__/tags/child.marko/effect#0; Db%;<button class=hold>hold <!></button>" });
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<button class=hold>hold ${_text_mark($scope0_id, "#text/1", input.label, _write_guard($scope0_reason, 1) * 2, $scope0_reason, 1)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/child.marko/effect#0");
	_scope($scope0_id, { input }, "__tests__/tags/child.marko", 0, { input: 0 }) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input", input, !_server_guard($scope0_reason, 0));
});

// template.marko
const $template = "<!><!><button class=call> </button>";
const $walks = "b%b D l";
const $setup = [[[
	"PatchTryBody:#text/0",
	"__tests__/template.marko/shell#8",
	"",
	"__tests__/template.marko/content#5"
]], ["__tests__/template.marko/effect#2"]];
_shells({
	"__tests__/template.marko/shell#11": "__tests__/template.marko/shell#11;b%;<!><!><!>",
	"__tests__/template.marko/shell#10": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko/shell#11"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko/shell#9": [[[[
		"PatchTryBody:#text/1",
		"__tests__/template.marko/shell#10",
		"",
		"__tests__/template.marko/content#6"
	]]], ";D l%;<h2> </h2><!><!>"],
	"__tests__/template.marko/shell#8": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko/shell#9"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko": [$setup, ";b%b D ;<!><!><button class=call> </button>"],
	"__tests__/template.marko/shell#12": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1)};${$template$1}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_items = _updates_from($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_items__closures = new Set();
	const $input_outer__closures = new Set();
	let held = null;
	let shown = "none";
	_try($scope0_id, "#text/0", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", input.outer, (outer) => {
			const $scope2_id = _scope_id();
			_html(`<h2>${_text_mark($scope2_id, "#text/0", outer, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</h2>`);
			_try($scope2_id, "#text/1", () => {
				_scope_reason();
				const $scope3_id = _scope_id();
				_await($scope3_id, "#text/0", input.items, (items) => {
					const $scope4_id = _scope_id();
					_for_of(items, (item) => {
						const $scope5_id = _scope_id();
						_filled_guard($scope0_reason, 1) && _patch_write($scope5_id, "PatchMarkedWrite:item_label", item?.label, !_server_guard($scope0_reason, 1));
						_set_scope_reason($uf__input_items << 1 | $uf__input_items << 3);
						const $childScope = _peek_scope_id($scope5_id, "#childScope/0", 0);
						child_default({
							actions: { read: _bind_resume(() => item.label, "__tests__/template.marko/fn/$actions#0", $scope5_id) },
							label: item.label,
							hold: _bind_resume(function(actions) {
								held = actions;
							}, "__tests__/template.marko/fn/$hold#1", $scope5_id)
						});
						_patch_child_end();
						_scope($scope5_id, {
							item_label: item?.label,
							_: _scope_with_id($scope4_id),
							"#childScope/0": _existing_scope($childScope)
						}, "__tests__/template.marko", "8:10", { item_label: ["item.label", "8:14"] });
					}, "id", $scope4_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#12", $scope0_reason, 1);
					_scope($scope4_id, {}, "__tests__/template.marko", "7:8");
				}, 1, 0, 1, $scope0_reason, 1);
				_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope3_id, "__tests__/template.marko/subscribe/input_items#4", 1);
				_subscribe(_unfilled_if($scope0_reason, 1) && $input_items__closures, _scope($scope3_id, { _: _scope_with_id($scope2_id) }, "__tests__/template.marko", "6:6"), _client_guard($scope0_reason, 1) && "__tests__/template.marko/subscribe/input_items#4", 0);
				_resume_branch($scope3_id);
			}, () => {
				_scope_reason();
				const $scope7_id = _scope_id();
				_html("<em>inner</em>");
			}, void 0, "__tests__/template.marko/content#6");
			_scope($scope2_id, {}, "__tests__/template.marko", "4:4");
		}, 1, 0, 1, $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_outer#3", 1);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_outer__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:2"), _client_guard($scope0_reason, 0) && "__tests__/template.marko/subscribe/input_outer#3", 0);
		_resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		const $scope6_id = _scope_id();
		_html("<em>loading</em>");
	}, void 0, "__tests__/template.marko/content#5");
	_html(`<button class=call>${_text_mark($scope0_id, "#text/2", shown, 1, 0, 0)}</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#2");
	_patch_let($scope0_id, "__tests__/template.marko/fill/held#7", held);
	_scope($scope0_id, {
		held,
		"ClosureScopes:input_items/10": _write_if($scope0_reason, 1) && $input_items__closures,
		"ClosureScopes:input_outer/9": _write_if($scope0_reason, 0) && _unfilled_if($scope0_reason, 0) && $input_outer__closures
	}, "__tests__/template.marko", 0, { held: "1:33" });
}, 1);
