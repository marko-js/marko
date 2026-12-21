// lib.ts
const units = [
	"",
	"K",
	"M"
];
const lib = { format(value) {
	return value.toUpperCase() + units[value.length % units.length];
} };

// template.marko
const $Panel_content__walks = "b%c";
const $Panel_content__template = "<!><!><!>";
const $template = "<!><!><!><button class=toggle>toggle</button>";
const $walks = "b%b%b b";
const $setup = [[], ["__tests__/template.marko/effect#1"]];
_shells({
	"__tests__/template.marko/content#2": "__tests__/template.marko/content#2",
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#1;b%b%b ;<!><!><!><button class=toggle>toggle</button>",
	"__tests__/template.marko/shell#6": `__tests__/template.marko/shell#6;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Panel_content__walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Panel_content__template)}`,
	"__tests__/template.marko/shell#9": "__tests__/template.marko/shell#9;D ;<em> </em>"
});
function $fmt(s) {
	return s + "!";
}
_resume("__tests__/template.marko/fn/$fmt#0", $fmt);
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_open__OR__input_label = _updates_from($scope0_reason, 0), $uf__input_open = _updates_from($scope0_reason, 3), $uf__input_label = _updates_from($scope0_reason, 4), $ui__input_show = _unfilled_if($scope0_reason, 2), $ui__input_other = _unfilled_if($scope0_reason, 5), $fg__input_open = _filled_guard($scope0_reason, 3), $fg__input_label = _filled_guard($scope0_reason, 4), $cg__input_show = _client_guard($scope0_reason, 2), $fg__input_other = _filled_guard($scope0_reason, 5);
	const $scope0_id = _scope_id();
	let open = false;
	const Panel = { content: _content_resume("__tests__/template.marko/content#2", ({ isOpen, fmt, label }) => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason(), $ui__fmt__OR__label = _unfilled_if($scope2_reason, 2), $ui__isOpen__OR__label = _unfilled_if($scope2_reason, 1), $ui__isOpen__OR__fmt = _unfilled_if($scope2_reason, 0), $fg__fmt = _filled_guard($scope2_reason, 5), $fg__label = _filled_guard($scope2_reason, 6), $cg__isOpen = _client_guard($scope2_reason, 4);
		_if(() => {
			if (isOpen) {
				const $scope3_id = _scope_id();
				_html(`<em>${_text_mark($scope3_id, "#text/0", fmt(label), _write_guard($scope2_reason, 2), $scope2_reason, 2)}</em>`);
				_patch_render($scope3_id, "__tests__/template.marko/setup/fmt+label#12", ((_filled_guard($scope2_reason, 5) ? " ^fmt" : "") + (_filled_guard($scope2_reason, 6) ? " ^label" : "")).slice(1), $scope2_reason, 2);
				_scope($scope3_id, { _: _write_if($scope2_reason, 2) && _scope_with_id($scope2_id) }, "__tests__/template.marko", "4:4");
				return 0;
			}
		}, $scope2_id, "#text/0", 1, _write_guard($scope2_reason, 4), 1, 0, 0, ["__tests__/template.marko/shell#9"], $scope2_reason, 4);
		$fg__fmt && $cg__isOpen && _patch_render($scope2_id, "__tests__/template.marko/setup/fmt#10", "fmt");
		$fg__label && $cg__isOpen && _patch_render($scope2_id, "__tests__/template.marko/setup/label#11", "label");
		_write_if($scope2_reason, 3) && _scope($scope2_id, {
			fmt: _write_if($scope2_reason, 1) && ($ui__isOpen__OR__label || $ui__fmt__OR__label) && fmt,
			label: _write_if($scope2_reason, 0) && ($ui__isOpen__OR__fmt || $ui__fmt__OR__label) && label
		}, "__tests__/template.marko", "3:2", {
			fmt: "3:25",
			label: "3:30"
		}) || ($fg__fmt && $ui__isOpen__OR__label && _patch_write($scope2_id, "PatchMarkedWrite:fmt", fmt, !_server_guard($scope2_reason, 5)), $fg__label && $ui__isOpen__OR__fmt && _patch_write($scope2_id, "PatchMarkedWrite:label", label, !_server_guard($scope2_reason, 6)));
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason($uf__input_open << 1 | $uf__input_open__OR__input_label << 3 | $uf__input_label << 5 | $uf__input_open__OR__input_label << 7 | $uf__input_open << 9 | $uf__input_label << 13);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			Panel.content({
				isOpen: input.open,
				fmt: lib.format,
				label: input.label
			});
			_patch_child_end();
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_open#7");
			_client_guard($scope0_reason, 4) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_label#8");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "8:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["__tests__/template.marko/shell#6"], $scope0_reason, 2);
	const Tag = input.other ? "div" : Panel;
	_dynamic_tag($scope0_id, "#text/1", _client_renders($scope0_reason, 1) ? 0 : Tag, {
		isOpen: !open,
		fmt: $fmt,
		label: input.label
	}, 8);
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	$ui__input_other && _patch_write($scope0_id, "PatchWrite:Panel", Panel, 1);
	$fg__input_open && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko/setup/input_open#7", "input_open");
	$fg__input_label && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko/setup/input_label#8", "input_label");
	_patch_render($scope0_id, "__tests__/template.marko/setup/input_other+Panel#4", 0, $scope0_reason, 5);
	_patch_render($scope0_id, "__tests__/template.marko/setup/input_label+open+Tag#5", (($fg__input_label ? " input_label" : "") + ($fg__input_other ? " Tag" : "")).slice(1));
	_patch_let($scope0_id, "__tests__/template.marko/fill/open#3", open);
	_scope($scope0_id, {
		input_open: _write_if($scope0_reason, 2) && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.open,
		input_label: input.label,
		open,
		Panel: $ui__input_other && Panel,
		Tag
	}, "__tests__/template.marko", 0, {
		input_open: ["input.open"],
		input_label: ["input.label"],
		open: "2:6",
		Panel: "3:9",
		Tag: "11:8"
	}) || ($fg__input_open && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_open", input.open, !_server_guard($scope0_reason, 3)), $fg__input_label && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 4)), $fg__input_other && _patch_write($scope0_id, "PatchMarkedWrite:Tag", Tag, !_server_guard($scope0_reason, 5)));
}, 1);
