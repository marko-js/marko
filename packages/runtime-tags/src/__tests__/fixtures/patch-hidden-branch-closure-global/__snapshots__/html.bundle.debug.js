// template.marko
const $Panel_content__walks = "b%c";
const $Panel_content__template = "<!><!><!>";
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Panel_content__template);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Panel_content__walks);
const $setup = [[]];
_shells({
	"__tests__/template.marko": `__tests__/template.marko;${((_w0) => `b/${_w0}&b`)($Panel_content__walks)};${((_w0) => `<!>${_w0}<!>`)($Panel_content__template)}`,
	"__tests__/template.marko/shell#5": "__tests__/template.marko/shell#5 !__tests__/template.marko/effect#1; b%;<button>toggle</button><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	const Panel = { content: _content("__tests__/template.marko/content#0", ({ label, suffix }) => {
		const $scope1_id = _scope_id(), $scope1_page = _page_render();
		let $Panel_content__label__closures;
		let $Panel_content__suffix__closures;
		const $scope1_reason = _scope_reason(), $wg__label = _write_guard($scope1_reason, 0), $sg__label = _server_guard($scope1_reason, 0), $wi__label = _write_if($scope1_reason, 0);
		_if(() => {
			if ($global$1.show) {
				const $scope2_id = _scope_id();
				$Panel_content__label__closures ||= new Set();
				$Panel_content__suffix__closures ||= new Set();
				let open = true;
				_html(`<button>toggle</button>${_el_mark($scope2_id, "#button/0")}`);
				_if(() => {
					if (open) {
						const $scope3_id = _scope_id();
						_html(`<span>${_text_mark($scope3_id, "#text/0", label, $wg__label)}${_escape(suffix)}</span>`);
						_client_guard($scope1_reason, 0) && _patch_render($scope3_id, "__tests__/template.marko/subscribe/label#2");
						_subscribe($wi__label && $Panel_content__label__closures, _scope($scope3_id, {}, "__tests__/template.marko", "5:6"), "__tests__/template.marko/subscribe/label#2", $wg__label);
						return 0;
					}
				}, $scope2_id, "#text/1", 1, 1, 0, 0, 1);
				_script($scope2_id, "__tests__/template.marko/effect#1");
				_patch_let($scope2_id, "__tests__/template.marko/fill/open#6", open);
				_scope($scope2_id, {
					open,
					_: _scope_with_id($scope1_id)
				}, "__tests__/template.marko", "2:4", { open: "3:10" });
				return 0;
			}
		}, $scope1_id, "#text/0", 1, $scope1_page, 1, 0, 0, ["__tests__/template.marko/shell#5"]);
		_fill_global_subscribe("__tests__/template.marko/global/$global_show#4", $scope1_id);
		_scope($scope1_id, {
			label: (!$sg__label || _unfilled_if() || $Panel_content__label__closures) && label,
			suffix,
			"ClosureScopes:label/5": $wi__label && $Panel_content__label__closures
		}, "__tests__/template.marko", "1:2", {
			label: "1:17",
			suffix: "1:24"
		}) || (_filled_guard($scope1_reason, 0) && (!$sg__label || _unfilled_if() || $Panel_content__label__closures) && _patch_write($scope1_id, "PatchMarkedWrite:label", label, !$sg__label) && _patch_subscribers($scope1_id, "__tests__/template.marko/subscribers/label#7", "label"), _filled_guard($scope1_reason, 1) && _patch_write($scope1_id, "PatchMarkedWrite:suffix", suffix, 1) && _patch_subscribers($scope1_id, "__tests__/template.marko/subscribers/suffix#8", "suffix"));
	}, $scope0_id) };
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	Panel.content({
		label: input.label,
		suffix: "!"
	});
	_patch_child_end();
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
