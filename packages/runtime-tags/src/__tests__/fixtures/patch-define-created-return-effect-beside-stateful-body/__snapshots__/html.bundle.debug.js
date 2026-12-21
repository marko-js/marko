// template.marko
const $Panel_content__walks = "b%c";
const $Panel_content__template = "<!><!><!>";
const $template = "<!><!><!><button id=t>toggle</button>";
const $walks = "b%b%b b";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko/content#1": "^__tests__/template.marko/content#1",
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;b%b%b ;<!><!><!><button id=t>toggle</button>",
	"__tests__/template.marko/shell#6": `__tests__/template.marko/shell#6;${/*@__PURE__*/ ((_w0) => `b0${_w0}&D l`)($Panel_content__walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<b> </b>`)($Panel_content__template)}`,
	"__tests__/template.marko/shell#7": "__tests__/template.marko/shell#7;D ;<em> </em>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_other = _unfilled_if($scope0_reason, 2), $fg__input_label = _filled_guard($scope0_reason, 3), $fg__input_other = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let open = false;
	const Panel = { content: _content_resume("__tests__/template.marko/content#1", ({ isOpen, label }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason(), $wg__isOpen = _write_guard($scope1_reason, 1), $fg__isOpen = _filled_guard($scope1_reason, 1), $fg__label = _filled_guard($scope1_reason, 2);
		_if(() => {
			if (isOpen) {
				const $scope3_id = _scope_id();
				_html(`<em>${_text_mark($scope3_id, "#text/0", label, _write_guard($scope1_reason, 2), $scope1_reason, 2)}</em>`);
				_scope($scope3_id, { _: _write_if($scope1_reason, 2) && _scope_with_id($scope1_id) }, "__tests__/template.marko", "3:4");
				return 0;
			}
		}, $scope1_id, "#text/0", 1, $wg__isOpen, 1, 0, 0, ["__tests__/template.marko/shell#7"], $scope1_reason, 1);
		const $return = label + "!";
		_script($scope1_id, "__tests__/template.marko/effect/isOpen+label#2", $wg__isOpen, $fg__isOpen || $fg__label);
		_scope($scope1_id, {
			isOpen,
			label
		}, "__tests__/template.marko", "2:2", {
			isOpen: "2:17",
			label: "2:25"
		}) || ($fg__isOpen && _patch_write($scope1_id, "PatchMarkedWrite:isOpen", isOpen, !_server_guard($scope1_reason, 1)), $fg__label && _patch_write($scope1_id, "PatchMarkedWrite:label", label, !_server_guard($scope1_reason, 2)));
		return $return;
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope2_id = _scope_id();
			_set_scope_reason(0);
			const $childScope = _peek_scope_id($scope2_id, "#childScope/0", 0);
			let r = Panel.content({
				isOpen: true,
				label: "k"
			});
			_patch_child_end();
			_html(`<b>${_text_mark($scope2_id, "#text/2", r, 0, 0, 0)}</b>`);
			_scope($scope2_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", "7:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko/shell#6"], $scope0_reason, 1);
	const Tag = input.other ? "div" : Panel;
	_dynamic_tag($scope0_id, "#text/1", _client_renders($scope0_reason, 0) ? 0 : Tag, {
		isOpen: !open,
		label: input.label
	}, 8);
	_html(`<button id=t>toggle</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	$ui__input_other && _patch_write($scope0_id, "PatchWrite:Panel", Panel, 1);
	_patch_render($scope0_id, "__tests__/template.marko/setup/input_other+Panel#4", 0, $scope0_reason, 2);
	_patch_render($scope0_id, "__tests__/template.marko/setup/input_label+open+Tag#5", (($fg__input_label ? " input_label" : "") + ($fg__input_other ? " Tag" : "")).slice(1));
	_patch_let($scope0_id, "__tests__/template.marko/fill/open#3", open);
	_scope($scope0_id, {
		input_label: input.label,
		open,
		Panel: $ui__input_other && Panel,
		Tag
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		open: "1:6",
		Panel: "2:9",
		Tag: "11:8"
	}) || ($fg__input_label && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 3)), $fg__input_other && _patch_write($scope0_id, "PatchMarkedWrite:Tag", Tag, !_server_guard($scope0_reason, 2)));
}, 1);
