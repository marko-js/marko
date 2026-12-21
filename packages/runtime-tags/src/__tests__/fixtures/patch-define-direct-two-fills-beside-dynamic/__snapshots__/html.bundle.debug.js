// template.marko
const $Panel_content__walks = "b%c";
const $Panel_content__template = "<!><!><!>";
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!><button>toggle</button>`)($Panel_content__template);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&%b b`)($Panel_content__walks);
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko/content#1": "__tests__/template.marko/content#1",
	"__tests__/template.marko": `__tests__/template.marko !__tests__/template.marko/effect#0;${((_w0) => `b/${_w0}&%b b`)($Panel_content__walks)};${((_w0) => `<!>${_w0}<!><button>toggle</button>`)($Panel_content__template)}`,
	"__tests__/template.marko/shell#6": "__tests__/template.marko/shell#6;D ;<em> </em>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_show__OR__input_label__OR__input_rest = _updates_from($scope0_reason, 3), $ui__input_show__OR__input_label__OR__input_rest = _unfilled_if($scope0_reason, 3), $ui__input_other = _unfilled_if($scope0_reason, 7), $fg__input_show = _filled_guard($scope0_reason, 4), $fg__input_label = _filled_guard($scope0_reason, 5), $fg__input_rest = _filled_guard($scope0_reason, 6), $fg__input_other = _filled_guard($scope0_reason, 7);
	const $scope0_id = _scope_id();
	let open = false;
	const Panel = { content: _content_resume("__tests__/template.marko/content#1", ({ isOpen, label }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason(), $ui__isOpen = _unfilled_if($scope1_reason, 0), $fg__label = _filled_guard($scope1_reason, 1);
		_if(() => {
			if (isOpen) {
				const $scope2_id = _scope_id();
				_html(`<em>${_text_mark($scope2_id, "#text/0", label, _write_guard($scope1_reason, 1), $scope1_reason, 1)}</em>`);
				_client_guard($scope1_reason, 1) && _patch_render($scope2_id, "__tests__/template.marko/setup/label#7");
				_scope($scope2_id, { _: _write_if($scope1_reason, 1) && _scope_with_id($scope1_id) }, "__tests__/template.marko", "3:4");
				return 0;
			}
		}, $scope1_id, "#text/0", 1, _write_guard($scope1_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#6"], $scope1_reason, 0);
		$fg__label && _client_guard($scope1_reason, 0) && _patch_render($scope1_id, "__tests__/template.marko/setup/label#7", "label");
		_write_if($scope1_reason, 0) && _scope($scope1_id, { label: ($ui__isOpen || _unfilled_if($scope1_reason, 1)) && label }, "__tests__/template.marko", "2:2", { label: "2:25" }) || $fg__label && $ui__isOpen && _patch_write($scope1_id, "PatchMarkedWrite:label", label, !_server_guard($scope1_reason, 1));
	}, $scope0_id) };
	_set_scope_reason($uf__input_show__OR__input_label__OR__input_rest << 1 | $uf__input_show__OR__input_label__OR__input_rest << 3);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	Panel.content({
		isOpen: input.show,
		label: input.label,
		...input.rest
	});
	_patch_child_end();
	const Tag = input.other ? "div" : Panel;
	_dynamic_tag($scope0_id, "#text/1", _client_renders($scope0_reason, 2) ? 0 : Tag, {
		isOpen: !open,
		label: input.label + "!"
	}, 8);
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	$ui__input_other && _patch_write($scope0_id, "PatchWrite:Panel", Panel, 1);
	(!_client_guard($scope0_reason, 4) || !_client_guard($scope0_reason, 5) || !_client_guard($scope0_reason, 6)) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_show+input_label+input_rest#3", (($fg__input_show ? " input_show" : "") + ($fg__input_label ? " input_label" : "") + ($fg__input_rest ? " input_rest" : "")).slice(1), $scope0_reason, 3);
	_patch_render($scope0_id, "__tests__/template.marko/setup/input_other+Panel#4", 0, $scope0_reason, 7);
	_patch_render($scope0_id, "__tests__/template.marko/setup/input_label+open+Tag#5", (($fg__input_label ? " input_label" : "") + ($fg__input_other ? " Tag" : "")).slice(1));
	_patch_let($scope0_id, "__tests__/template.marko/fill/open#2", open);
	_scope($scope0_id, {
		input_show: _write_if($scope0_reason, 1) && $ui__input_show__OR__input_label__OR__input_rest && input.show,
		input_label: input.label,
		input_rest: _write_if($scope0_reason, 0) && $ui__input_show__OR__input_label__OR__input_rest && input.rest,
		open,
		Panel: $ui__input_other && Panel,
		Tag,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, {
		input_show: ["input.show"],
		input_label: ["input.label"],
		input_rest: ["input.rest"],
		open: "1:6",
		Panel: "2:9",
		Tag: "8:8"
	}) || ($fg__input_show && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_show", input.show, !_server_guard($scope0_reason, 4)), $fg__input_label && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 5)), $fg__input_rest && _unfilled_if($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_rest", input.rest, !_server_guard($scope0_reason, 6)), $fg__input_other && _patch_write($scope0_id, "PatchMarkedWrite:Tag", Tag, !_server_guard($scope0_reason, 7)));
}, 1);
