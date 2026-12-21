// template.marko
const $Outer_content__walks = "b%c";
const $Outer_content__template = "<!><!><!>";
const $Inner_content__walks = "b%c";
const $Inner_content__template = "<!><!><!>";
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!><button>toggle</button>`)($Outer_content__template);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&%b b`)($Outer_content__walks);
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko/content#1": "__tests__/template.marko/content#1",
	"__tests__/template.marko": `__tests__/template.marko !__tests__/template.marko/effect#0;${((_w0) => `b/${_w0}&%b b`)($Outer_content__walks)};${((_w0) => `<!>${_w0}<!><button>toggle</button>`)($Outer_content__template)}`,
	"__tests__/template.marko/shell#6": `__tests__/template.marko/shell#6;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Inner_content__walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Inner_content__template)}`,
	"__tests__/template.marko/shell#9": "__tests__/template.marko/shell#9;D ;<em> </em>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_other = _unfilled_if($scope0_reason, 5), $fg__input_label = _filled_guard($scope0_reason, 3), $fg__input_other = _filled_guard($scope0_reason, 5);
	const $scope0_id = _scope_id();
	let open = false;
	const Inner = { content: _content_resume("__tests__/template.marko/content#1", ({ isOpen, label }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason(), $ui__isOpen = _unfilled_if($scope1_reason, 0), $fg__label = _filled_guard($scope1_reason, 1);
		_if(() => {
			if (isOpen) {
				const $scope4_id = _scope_id();
				_html(`<em>${_text_mark($scope4_id, "#text/0", label, _write_guard($scope1_reason, 1), $scope1_reason, 1)}</em>`);
				_client_guard($scope1_reason, 1) && _patch_render($scope4_id, "__tests__/template.marko/setup/label#10");
				_scope($scope4_id, { _: _write_if($scope1_reason, 1) && _scope_with_id($scope1_id) }, "__tests__/template.marko", "3:4");
				return 0;
			}
		}, $scope1_id, "#text/0", 1, _write_guard($scope1_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#9"], $scope1_reason, 0);
		$fg__label && _client_guard($scope1_reason, 0) && _patch_render($scope1_id, "__tests__/template.marko/setup/label#10", "label");
		_write_if($scope1_reason, 0) && _scope($scope1_id, { label: ($ui__isOpen || _unfilled_if($scope1_reason, 1)) && label }, "__tests__/template.marko", "2:2", { label: "2:25" }) || $fg__label && $ui__isOpen && _patch_write($scope1_id, "PatchMarkedWrite:label", label, !_server_guard($scope1_reason, 1));
	}, $scope0_id) };
	const Outer = { content: _content("__tests__/template.marko/content#2", ({ isOpen, label, show }) => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason(), $ui__show = _unfilled_if($scope2_reason, 3), $fg__isOpen = _filled_guard($scope2_reason, 1), $fg__label2 = _filled_guard($scope2_reason, 2), $cg__show = _client_guard($scope2_reason, 3);
		_if(() => {
			if (show) {
				const $scope3_id = _scope_id();
				_set_scope_reason(_updates_from($scope2_reason, 1) << 1 | _updates_from($scope2_reason, 2) << 3);
				const $childScope = _peek_scope_id($scope3_id, "#childScope/0", 0);
				Inner.content({
					isOpen,
					label
				});
				_patch_child_end();
				_client_guard($scope2_reason, 1) && _patch_render($scope3_id, "__tests__/template.marko/setup/isOpen#7");
				_client_guard($scope2_reason, 2) && _patch_render($scope3_id, "__tests__/template.marko/setup/label#8");
				_scope($scope3_id, {
					_: _write_if($scope2_reason, 0) && _scope_with_id($scope2_id),
					"#childScope/0": _existing_scope($childScope)
				}, "__tests__/template.marko", "8:4");
				return 0;
			}
		}, $scope2_id, "#text/0", 1, _write_guard($scope2_reason, 3), 1, 0, 0, ["__tests__/template.marko/shell#6"], $scope2_reason, 3);
		$fg__isOpen && $cg__show && _patch_render($scope2_id, "__tests__/template.marko/setup/isOpen#7", "isOpen");
		$fg__label2 && $cg__show && _patch_render($scope2_id, "__tests__/template.marko/setup/label#8", "label");
		_write_if($scope2_reason, 3) && _scope($scope2_id, {
			isOpen: ($ui__show || _unfilled_if($scope2_reason, 1)) && isOpen,
			label: ($ui__show || _unfilled_if($scope2_reason, 2)) && label
		}, "__tests__/template.marko", "7:2", {
			isOpen: "7:17",
			label: "7:25"
		}) || ($fg__isOpen && $ui__show && _patch_write($scope2_id, "PatchMarkedWrite:isOpen", isOpen, !_server_guard($scope2_reason, 1)), $fg__label2 && $ui__show && _patch_write($scope2_id, "PatchMarkedWrite:label", label, !_server_guard($scope2_reason, 2)));
	}, $scope0_id) };
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 2) << 3 | _updates_from($scope0_reason, 3) << 5 | _updates_from($scope0_reason, 4) << 7);
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/0", 1);
	Outer.content({
		isOpen: input.open,
		label: input.label,
		show: input.show
	});
	_patch_child_end();
	const Tag = input.other ? "div" : Inner;
	_dynamic_tag($scope0_id, "#text/1", _client_renders($scope0_reason, 1) ? 0 : Tag, {
		isOpen: !open,
		label: input.label + "!"
	}, 16);
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	$ui__input_other && _patch_write($scope0_id, "PatchWrite:Inner", Inner, 1);
	_patch_render($scope0_id, "__tests__/template.marko/setup/input_other+Inner#4", 0, $scope0_reason, 5);
	_patch_render($scope0_id, "__tests__/template.marko/setup/input_label+open+Tag#5", (($fg__input_label ? " input_label" : "") + ($fg__input_other ? " Tag" : "")).slice(1));
	_patch_let($scope0_id, "__tests__/template.marko/fill/open#3", open);
	_scope($scope0_id, {
		input_label: input.label,
		open,
		Inner: $ui__input_other && Inner,
		Tag,
		"#childScope/0": _existing_scope($childScope2)
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		open: "1:6",
		Inner: "2:9",
		Tag: "13:8"
	}) || ($fg__input_label && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 3)), $fg__input_other && _patch_write($scope0_id, "PatchMarkedWrite:Tag", Tag, !_server_guard($scope0_reason, 5)));
}, 1);
