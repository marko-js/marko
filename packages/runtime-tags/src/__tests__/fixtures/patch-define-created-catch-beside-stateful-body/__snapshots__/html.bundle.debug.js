// template.marko
const $template = "<!><!><!><button>toggle</button>";
const $walks = "b%b%b b";
const $setup = [[[
	"PatchTryBody:#text/0",
	"__tests__/template.marko/shell#9",
	"__tests__/template.marko/content#1"
]], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko/content#4": "__tests__/template.marko/content#4",
	"__tests__/template.marko/shell#9": "__tests__/template.marko/shell#9;b%;<!><!><span>ok</span>",
	"__tests__/template.marko/content#1": "__tests__/template.marko/content#1",
	"__tests__/template.marko": [$setup, ";b%b%b ;<!><!><!><button>toggle</button>"],
	"__tests__/template.marko/shell#10": "__tests__/template.marko/shell#10;D ;<em> </em>",
	"__tests__/template.marko/shell#12": "__tests__/template.marko/shell#12; ; "
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 1), $cg__input_fail = _client_guard($scope0_reason, 2), $wg__input_fail = _write_guard($scope0_reason, 2), $ui__input_other = _unfilled_if($scope0_reason, 3), $fg__input_label = _filled_guard($scope0_reason, 1), $fg__input_other = _filled_guard($scope0_reason, 3), $wi__input_fail = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const $input_fail__closures = new Set();
	let open = false;
	const Panel = { content: _content_resume("__tests__/template.marko/content#4", ({ isOpen, label }) => {
		const $scope3_id = _scope_id();
		const $scope3_reason = _scope_reason(), $ui__isOpen = _unfilled_if($scope3_reason, 0);
		_if(() => {
			if (isOpen) {
				const $scope4_id = _scope_id();
				_html(`<em>${_text_mark($scope4_id, "#text/0", label, _write_guard($scope3_reason, 1), $scope3_reason, 1)}</em>`);
				_client_guard($scope3_reason, 1) && _patch_render($scope4_id, "__tests__/template.marko/setup/label#11");
				_scope($scope4_id, { _: _write_if($scope3_reason, 1) && _scope_with_id($scope3_id) }, "__tests__/template.marko", "3:4");
				return 0;
			}
		}, $scope3_id, "#text/0", 1, _write_guard($scope3_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#10"], $scope3_reason, 0);
		_filled_guard($scope3_reason, 1) && $ui__isOpen && _patch_write($scope3_id, "PatchWrite:label", label, 1);
		_write_if($scope3_reason, 0) && _scope($scope3_id, { label: ($ui__isOpen || _unfilled_if($scope3_reason, 1)) && label }, "__tests__/template.marko", "2:2", { label: "2:25" });
	}, $scope0_id) };
	_try($scope0_id, "#text/0", () => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_if(() => {
			if (input.fail) {
				const $scope5_id = _scope_id();
				_html(_text_mark($scope5_id, "#text/0", (() => {
					throw new Error("fail");
				})(), 0, 0, 0));
				_scope($scope5_id, {}, "__tests__/template.marko", "8:4");
				return 0;
			}
		}, $scope2_id, "#text/0", 1, $wg__input_fail, 1, 0, 0, ["__tests__/template.marko/shell#12"], $scope0_reason, 2);
		_html("<span>ok</span>");
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "__tests__/template.marko/subscribe/input_fail#3", $cg__input_fail);
		$wi__input_fail && _subscribe(_unfilled_if($scope0_reason, 2) && $input_fail__closures, _scope($scope2_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "7:2"), $cg__input_fail && "__tests__/template.marko/subscribe/input_fail#3", $wg__input_fail);
	}, void 0, (err) => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_set_scope_reason(_updates_from($scope0_reason, 1) << 3);
		const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
		Panel.content({
			isOpen: true,
			label: input.label
		});
		_patch_child_end();
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_label#2", $cg__input_label);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope1_id, {
			_: _scope_with_id($scope0_id),
			"#childScope/0": _existing_scope($childScope)
		}, "__tests__/template.marko", "12:4"), $cg__input_label && "__tests__/template.marko/subscribe/input_label#2", 0);
		_resume_branch($scope1_id);
	}, 0, "__tests__/template.marko/content#1", "__tests__/template.marko/shell#9");
	const Tag = input.other ? "div" : Panel;
	_dynamic_tag($scope0_id, "#text/1", _client_renders($scope0_reason, 0) ? 0 : Tag, {
		isOpen: !open,
		label: input.label + "!"
	}, 8);
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	$ui__input_other && _patch_write($scope0_id, "PatchWrite:Panel", Panel, 1);
	_patch_render($scope0_id, "__tests__/template.marko/setup/input_other+Panel#6", 0, $scope0_reason, 3);
	_patch_render($scope0_id, "__tests__/template.marko/setup/input_label+open+Tag#7", (($fg__input_label ? " input_label" : "") + ($fg__input_other ? " Tag" : "")).slice(1));
	_patch_let($scope0_id, "__tests__/template.marko/fill/open#5", open);
	_scope($scope0_id, {
		input_label: input.label,
		open,
		Panel: $ui__input_other && Panel,
		Tag,
		"ClosureScopes:input_label/13": _write_if($scope0_reason, 1) && $input_label__closures,
		"ClosureScopes:input_fail/14": $wi__input_fail && _unfilled_if($scope0_reason, 2) && $input_fail__closures
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		open: "1:6",
		Panel: "2:9",
		Tag: "16:8"
	}) || ($fg__input_label && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_label#8", "input_label"), $fg__input_other && _patch_write($scope0_id, "PatchMarkedWrite:Tag", Tag, !_server_guard($scope0_reason, 3)));
}, 1);
