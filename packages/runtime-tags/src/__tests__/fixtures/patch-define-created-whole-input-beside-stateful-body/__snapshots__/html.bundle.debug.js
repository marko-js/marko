// template.marko
const $Panel_content__walks = "b%c";
const $Panel_content__template = "<!><!><!>";
const $template = "<!><!><!><button>toggle</button>";
const $walks = "b%b%b b";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko/content#1": "__tests__/template.marko/content#1",
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;b%b%b ;<!><!><!><button>toggle</button>",
	"__tests__/template.marko/shell#5": `__tests__/template.marko/shell#5;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Panel_content__walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Panel_content__template)}`,
	"__tests__/template.marko/shell#6": "__tests__/template.marko/shell#6;b%bD ;<!><!><span> </span>",
	"__tests__/template.marko/shell#9": "__tests__/template.marko/shell#9;D ;<em> </em>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_other = _unfilled_if($scope0_reason, 2), $fg__input_label = _filled_guard($scope0_reason, 3), $fg__input_other = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let open = false;
	const Panel = { content: _content_resume("__tests__/template.marko/content#1", (attrs) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason(), $ui__attrs_isOpen = _unfilled_if($scope1_reason, 1);
		_if(() => {
			if (attrs.isOpen) {
				const $scope3_id = _scope_id();
				_for_of(attrs.item, (it) => {
					const $scope4_id = _scope_id();
					_html(`<em>${_text_mark($scope4_id, "#text/0", it.label, _write_guard($scope1_reason, 2), $scope1_reason, 2)}</em>`);
					_scope($scope4_id, {}, "__tests__/template.marko", "4:6");
				}, 0, $scope3_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#9", $scope1_reason, 2);
				_html(`<span>${_text_mark($scope3_id, "#text/1", Object.keys(attrs).length, _write_guard($scope1_reason, 0), $scope1_reason, 0)}</span>`);
				_scope($scope3_id, { _: _write_if($scope1_reason, 0) && _scope_with_id($scope1_id) }, "__tests__/template.marko", "3:4");
				return 0;
			}
		}, $scope1_id, "#text/0", 1, _write_guard($scope1_reason, 1), 1, 0, 0, ["__tests__/template.marko/shell#6"], $scope1_reason, 1);
		_filled_guard($scope1_reason, 2) && $ui__attrs_isOpen && _patch_write($scope1_id, "PatchWrite:attrs_item", attrs?.item, 1);
		_write_if($scope1_reason, 1) && _scope($scope1_id, { attrs_item: $ui__attrs_isOpen && attrs?.item }, "__tests__/template.marko", "2:2", { attrs_item: ["attrs.item", "2:15"] });
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope2_id = _scope_id();
			_set_scope_reason(0);
			let $item;
			if (true) {
				$item = attrTag({ label: "x" });
			}
			const $childScope = _peek_scope_id($scope2_id, "#childScope/0", 0);
			Panel.content({
				isOpen: true,
				item: $item
			});
			_patch_child_end();
			_scope($scope2_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", "10:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko/shell#5"], $scope0_reason, 1);
	const Tag = input.other ? "div" : Panel;
	_dynamic_tag($scope0_id, "#text/1", _client_renders($scope0_reason, 0) ? 0 : Tag, {
		isOpen: !open,
		item: attrTag({ label: input.label + "!" })
	}, 8);
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	$ui__input_other && _patch_write($scope0_id, "PatchWrite:Panel", Panel, 1);
	_patch_render($scope0_id, "__tests__/template.marko/setup/input_other+Panel#3", 0, $scope0_reason, 2);
	_patch_render($scope0_id, "__tests__/template.marko/setup/input_label+open+Tag#4", (($fg__input_label ? " input_label" : "") + ($fg__input_other ? " Tag" : "")).slice(1));
	_patch_let($scope0_id, "__tests__/template.marko/fill/open#2", open);
	_scope($scope0_id, {
		input_label: input.label,
		open,
		Panel: $ui__input_other && Panel,
		Tag
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		open: "1:6",
		Panel: "2:9",
		Tag: "17:8"
	}) || ($fg__input_label && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 3)), $fg__input_other && _patch_write($scope0_id, "PatchMarkedWrite:Tag", Tag, !_server_guard($scope0_reason, 2)));
}, 1);
