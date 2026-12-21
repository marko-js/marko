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
	"__tests__/template.marko/content#6"
]], ["__tests__/template.marko/effect#4"]];
_shells({
	"__tests__/template.marko/shell#9": "__tests__/template.marko/shell#9;b%;<!><!><!>",
	"__tests__/template.marko/shell#8": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko/shell#9"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko": [$setup, ";b%b D ;<!><!><button class=call> </button>"],
	"__tests__/template.marko/shell#10": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1)};${$template$1}`],
	"__tests__/template.marko/shell#13": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1)};${$template$1}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_data = _updates_from($scope0_reason, 0), $cg__input_data = _client_guard($scope0_reason, 0), $sg__input_data = _server_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_data__closures = new Set();
	let held = null;
	let shown = "none";
	_try($scope0_id, "#text/0", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", input.data, (data) => {
			const $scope2_id = _scope_id();
			_if(() => {
				if (data.first) {
					const $scope3_id = _scope_id();
					const text = "first:" + data.label;
					_filled_guard($scope0_reason, 0) && _patch_write($scope3_id, "PatchMarkedWrite:text", text, !$sg__input_data);
					_set_scope_reason($uf__input_data << 1 | $uf__input_data << 3);
					const $childScope = _peek_scope_id($scope3_id, "#childScope/0", 0);
					child_default({
						actions: { read: _bind_resume(() => text, "__tests__/template.marko/fn/$actions#0", $scope3_id) },
						label: data.label,
						hold: _bind_resume(function(actions) {
							held = actions;
						}, "__tests__/template.marko/fn/$hold#1", $scope3_id)
					});
					_patch_child_end();
					$cg__input_data && _patch_render($scope3_id, "__tests__/template.marko/setup/data_label#11");
					$cg__input_data && _patch_render($scope3_id, "__tests__/template.marko/setup/data_label+text#12");
					_scope($scope3_id, {
						text,
						_: _scope_with_id($scope2_id),
						"#childScope/0": _existing_scope($childScope)
					}, "__tests__/template.marko", "5:6", { text: "6:14" });
					return 0;
				} else {
					const $scope4_id = _scope_id();
					const text = "second:" + data.label;
					_filled_guard($scope0_reason, 0) && _patch_write($scope4_id, "PatchMarkedWrite:text", text, !$sg__input_data);
					_set_scope_reason($uf__input_data << 1 | $uf__input_data << 3);
					const $childScope2 = _peek_scope_id($scope4_id, "#childScope/0", 0);
					child_default({
						actions: { read: _bind_resume(() => text, "__tests__/template.marko/fn/$actions2#2", $scope4_id) },
						label: data.label,
						hold: _bind_resume(function(actions) {
							held = actions;
						}, "__tests__/template.marko/fn/$hold2#3", $scope4_id)
					});
					_patch_child_end();
					$cg__input_data && _patch_render($scope4_id, "__tests__/template.marko/setup/data_label#14");
					$cg__input_data && _patch_render($scope4_id, "__tests__/template.marko/setup/data_label+text#15");
					_scope($scope4_id, {
						text,
						_: _scope_with_id($scope2_id),
						"#childScope/0": _existing_scope($childScope2)
					}, "__tests__/template.marko", "13:6", { text: "14:14" });
					return 1;
				}
			}, $scope2_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#10", "__tests__/template.marko/shell#13"], $scope0_reason, 0);
			_scope($scope2_id, {}, "__tests__/template.marko", "4:4");
		}, 1, 0, 1, $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_data#5", 1);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_data__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:2"), $cg__input_data && "__tests__/template.marko/subscribe/input_data#5", 0);
		_resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		const $scope5_id = _scope_id();
		_html("<em>loading</em>");
	}, void 0, "__tests__/template.marko/content#6");
	_html(`<button class=call>${_text_mark($scope0_id, "#text/2", shown, 1, 0, 0)}</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#4");
	_patch_let($scope0_id, "__tests__/template.marko/fill/held#7", held);
	_scope($scope0_id, {
		held,
		"ClosureScopes:input_data/8": _write_if($scope0_reason, 0) && $input_data__closures
	}, "__tests__/template.marko", 0, { held: "1:33" });
}, 1);
