// named.marko
const $template$1 = "";
const $walks$1 = "";
const $setup$1 = [[]];
_shells({ "__tests__/named.marko": "^__tests__/named.marko," });
var named_default = _template("__tests__/named.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $return = input.p;
	return $return;
});

// template.marko
const $template = "<!><!><!><p> </p><!><!>";
const $walks = "b1b%bD l%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko/content#3": "__tests__/template.marko/content#3,x",
	"__tests__/template.marko": "__tests__/template.marko;b1b%bD l%;<!><!><!><p> </p><!><!>",
	"__tests__/template.marko/shell#5": "__tests__/template.marko/shell#5 !__tests__/template.marko/effect#2;b1b ;<!><!><button class=check>Click</button>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_on = _write_guard($scope0_reason, 0), $ui__input_on = _unfilled_if($scope0_reason, 0), $uf__input_on = _updates_from($scope0_reason, 0), $fg__input_show = _filled_guard($scope0_reason, 1), $cg__input_on = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	const $inputonNamedNamed_scope = _peek_scope_id();
	let name = _dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : input.on ? named_default : named_default, { p: input.on ? "b" : "i" }, 1, 0, 0, 1, $scope0_reason, 0, 0, void 0, 0, 1);
	_var($scope0_id, "#scopeOffset/1", $inputonNamedNamed_scope, "__tests__/template.marko/var/name#0");
	_dynamic_tag($scope0_id, "#text/2", name, {}, 10, 0, 0, $wg__input_on, $scope0_reason, 0);
	_html(`<p>${_text_mark($scope0_id, "#text/3", name + $global$1.g, 1, (2 | $uf__input_on) << 1, 0)}</p>`);
	_if(() => {
		if (input.on) {
			const $scope1_id = _scope_id();
			const $inputshowbutton_scope = _peek_scope_id();
			let el = _dynamic_tag($scope1_id, "#text/0", _client_renders($scope0_reason, 1) ? 0 : input.show && "button", {}, 18, _content("__tests__/template.marko/content#3", () => {
				const $scope2_id = _scope_id();
				_scope_reason();
				_html("x");
			}, $scope1_id, 1), 0, 1, $scope0_reason, 1, 0, void 0, 0, "__tests__/template.marko/var/el#1");
			_var($scope1_id, "#scopeOffset/1", $inputshowbutton_scope, "__tests__/template.marko/var/el#1");
			_html(`<button class=check>Click</button>${_el_mark($scope1_id, "#button/2")}`);
			_script($scope1_id, "__tests__/template.marko/effect#2");
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_show#6");
			_scope($scope1_id, {
				el,
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id)
			}, "__tests__/template.marko", "5:2", { el: "6:30" });
			return 0;
		}
	}, $scope0_id, "#text/4", 1, $wg__input_on, 1, 0, 0, ["__tests__/template.marko/shell#5"], $scope0_reason, 0);
	_fill_global_subscribe("__tests__/template.marko/global/$global_g#4", $scope0_id, $cg__input_on);
	_filled_guard($scope0_reason, 0) && _unfilled_if((2 | $uf__input_on) << 1, 0) && _patch_write($scope0_id, "PatchWrite:name", name, 1);
	$fg__input_show && $cg__input_on && _patch_render($scope0_id, "__tests__/template.marko/setup/input_show#6", "input_show");
	_scope($scope0_id, {
		input_show: _write_if($scope0_reason, 0) && ($ui__input_on || _unfilled_if($scope0_reason, 1)) && input.show,
		name: ($ui__input_on || _unfilled_if()) && name
	}, "__tests__/template.marko", 0, {
		input_show: ["input.show"],
		name: "2:30"
	}) || $fg__input_show && $ui__input_on && _patch_write($scope0_id, "PatchMarkedWrite:input_show", input.show, !_server_guard($scope0_reason, 1));
}, 1);
