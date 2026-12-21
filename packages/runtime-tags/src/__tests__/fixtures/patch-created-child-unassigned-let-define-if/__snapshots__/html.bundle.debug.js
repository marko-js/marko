// tags/card.marko
const $Panel_content__walks = "b%c";
const $Panel_content__template = "<!><!><!>";
const $template$1 = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Panel_content__template);
const $walks$1 = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Panel_content__walks);
const $setup$1 = [[]];
_shells({ "__tests__/tags/card.marko": `__tests__/tags/card.marko !;${((_w0) => `b/${_w0}&b`)($Panel_content__walks)};${((_w0) => `<!>${_w0}<!>`)($Panel_content__template)}` });
var card_default = _template("__tests__/tags/card.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let n = input.n;
	const Panel = { content: _content("__tests__/tags/card.marko/content#0", ({ open }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason(), $wg__open = _write_guard($scope1_reason, 0), $wi__open = _write_if($scope1_reason, 0);
		_if(() => {
			if (open) {
				const $scope2_id = _scope_id();
				_html("<p><b>yes</b></p>");
				$wi__open && _scope($scope2_id, {}, "__tests__/tags/card.marko", "2:26");
				return 0;
			}
		}, $scope1_id, "#text/0", $wg__open, $wg__open, 0, 0, 1);
		$wi__open && _scope($scope1_id, {}, "__tests__/tags/card.marko", "2:2");
	}, $scope0_id) };
	_set_scope_reason(2);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	Panel.content({ open: n });
	_patch_child_end();
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/tags/card.marko/fill/n#1", n);
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/tags/card.marko", 0);
});

// template.marko
const $template = "<button> </button><main><!></main>";
const $walks = " D lD%l";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0; D lD%;<button> </button><main><!></main>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_on__OR__input_n = _unfilled_if($scope0_reason, 0), $fg__input_on = _filled_guard($scope0_reason, 1), $fg__input_n = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let c = 0;
	_html(`<button>${_text_mark($scope0_id, "#text/1", c)}</button>${_el_mark($scope0_id, "#button/0")}<main>`);
	_dynamic_tag($scope0_id, "#text/2", _client_renders($scope0_reason, 0) ? 0 : input.on ? card_default : "div", { n: input.n }, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</main>");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_on+input_n#2", (($fg__input_on ? " input_on" : "") + ($fg__input_n ? " input_n" : "")).slice(1), $scope0_reason, 0);
	_patch_let($scope0_id, "__tests__/template.marko/fill/c#1", c);
	_scope($scope0_id, {
		input_on: _write_if($scope0_reason, 2) && $ui__input_on__OR__input_n && input.on,
		input_n: _write_if($scope0_reason, 1) && $ui__input_on__OR__input_n && input.n,
		c
	}, "__tests__/template.marko", 0, {
		input_on: ["input.on"],
		input_n: ["input.n"],
		c: "2:6"
	}) || ($fg__input_on && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_on", input.on, !_server_guard($scope0_reason, 1)), $fg__input_n && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_n", input.n, !_server_guard($scope0_reason, 2)));
}, 1);
