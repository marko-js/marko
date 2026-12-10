// template.marko
const $Panel_content__walks = "b%c";
const $Panel_content__template = "<!><!><!>";
const $template = "<!><!><!><button>toggle</button>";
const $walks = "b%b%b b";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content",
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0;b%b%b ;<!><!><!><button>toggle</button>",
	"__tests__/template.marko_2*shell": "__tests__/template.marko_2*shell;D%c%;<em><!> <!></em>",
	"__tests__/template.marko_3*shell": `__tests__/template.marko_3*shell >#childScope/0> >#childScope/1>;${/*@__PURE__*/ ((_w0, _w1) => `b/${_w0}&/${_w1}&b`)($Panel_content__walks, $Panel_content__walks)};${/*@__PURE__*/ ((_w0, _w1) => `<!>${_w0}${_w1}<!>`)($Panel_content__template, $Panel_content__template)}`
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 2), $wg__input_label = _write_guard($scope0_reason, 2), $uf__input_label = _updates_from($scope0_reason, 2), $ui__input_show = _unfilled_if($scope0_reason, 3), $ui__input_other = _unfilled_if($scope0_reason, 5), $fg__input_label = _filled_guard($scope0_reason, 2), $fg__input_open = _filled_guard($scope0_reason, 4), $cg__input_show = _client_guard($scope0_reason, 3), $fg__input_other = _filled_guard($scope0_reason, 5);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	let open = false;
	const Panel = { content: _content_resume("__tests__/template.marko_1*content", ({ isOpen, label }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason(), $wg__label = _write_guard($scope1_reason, 1), $ui__isOpen = _unfilled_if($scope1_reason, 0), $fg__label = _filled_guard($scope1_reason, 1);
		_if(() => {
			if (isOpen) {
				const $scope2_id = _scope_id();
				_html(`<em>${_text_mark($scope2_id, "#text/0", label, $wg__label, $scope1_reason, 1)} ${_text_mark($scope2_id, "#text/1", input.label, $wg__input_label * 2, $scope0_reason, 2)}</em>`);
				_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_label#0:5/subscribe", $cg__input_label);
				_client_guard($scope1_reason, 1) && _patch_render($scope2_id, "__tests__/template.marko_2_label#1:4/setup");
				_subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "3:4"), $cg__input_label && "__tests__/template.marko_2_input_label#0:5/subscribe", $wg__input_label || $wg__label);
				$wg__input_label || $wg__label || _resume_branch($scope2_id);
				return 0;
			}
		}, $scope1_id, "#text/0", 1, _write_guard($scope1_reason, 0), 1, 0, 0, ["__tests__/template.marko_2*shell"], $scope1_reason, 0);
		$fg__label && _client_guard($scope1_reason, 0) && _patch_render($scope1_id, "__tests__/template.marko_2_label#1:4/setup", "label");
		_scope($scope1_id, {
			label: _write_if($scope1_reason, 0) && ($ui__isOpen || _unfilled_if($scope1_reason, 1)) && label,
			_: _scope_with_id($scope0_id)
		}, "__tests__/template.marko", "2:2", { label: "2:25" }) || $fg__label && $ui__isOpen && _patch_write($scope1_id, "PatchMarkedWrite:label", label, !_server_guard($scope1_reason, 1));
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope3_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 4) << 1 | $uf__input_label << 3);
			const $childScope = _peek_scope_id($scope3_id, "#childScope/0", 0, 0, $scope0_id);
			Panel.content({
				isOpen: input.open,
				label: input.label
			});
			_patch_child_end($childScope, $scope0_id);
			_set_scope_reason($uf__input_label << 3);
			const $childScope2 = _peek_scope_id($scope3_id, "#childScope/1", 1, 0, $scope0_id);
			Panel.content({
				isOpen: true,
				label: input.label
			});
			_patch_child_end($childScope2, $scope0_id);
			$cg__input_label && _patch_render($scope3_id, "__tests__/template.marko_3_input_label#0:5/setup");
			_client_guard($scope0_reason, 4) && _patch_render($scope3_id, "__tests__/template.marko_3_input_open#0:7/setup");
			_scope($scope3_id, {
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope),
				"#childScope/1": _existing_scope($childScope2)
			}, "__tests__/template.marko", "7:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 3), 1, 0, 0, ["__tests__/template.marko_3*shell"], $scope0_reason, 3);
	const Tag = input.other ? "div" : Panel;
	_dynamic_tag($scope0_id, "#text/1", _client_renders($scope0_reason, 0) ? 0 : Tag, {
		isOpen: !open,
		label: input.label + "!"
	}, 16);
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	$ui__input_other && _patch_write($scope0_id, "PatchWrite:Panel", Panel, 1);
	$fg__input_label && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko_3_input_label#0:5/setup", "input_label");
	$fg__input_open && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko_3_input_open#0:7/setup", "input_open");
	_patch_render($scope0_id, "__tests__/template.marko_0_input_other#8_Panel#10/setup", 0, $scope0_reason, 5);
	_patch_render($scope0_id, "__tests__/template.marko_0_input_label#5_open#9_Tag#12/setup", (($fg__input_label ? " input_label" : "") + ($fg__input_other ? " Tag" : "")).slice(1));
	_patch_let($scope0_id, "__tests__/template.marko_0_open#9/fill", open);
	_scope($scope0_id, {
		input_label: input.label,
		input_open: _write_if($scope0_reason, 3) && ($ui__input_show || _unfilled_if($scope0_reason, 4)) && input.open,
		open,
		Panel: $ui__input_other && Panel,
		Tag,
		"ClosureScopes:input_label/14": _write_if($scope0_reason, 2) && $input_label__closures
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		input_open: ["input.open"],
		open: "1:6",
		Panel: "2:9",
		Tag: "11:8"
	}) || ($fg__input_label && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_label#5/subscribers", "input_label"), $fg__input_open && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_open", input.open, !_server_guard($scope0_reason, 4)), $fg__input_other && _patch_write($scope0_id, "PatchMarkedWrite:Tag", Tag, !_server_guard($scope0_reason, 5)));
}, 1);
