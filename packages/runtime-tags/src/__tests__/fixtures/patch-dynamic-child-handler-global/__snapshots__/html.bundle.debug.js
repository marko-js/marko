// tags/child.marko
const $template$1 = "<main><h1> </h1><button>read</button></main>";
const $walks$1 = "E l l";
const $setup$1 = [[], ["__tests__/tags/child.marko/effect#0"]];
_shells({ "__tests__/tags/child.marko": "__tests__/tags/child.marko !__tests__/tags/child.marko/effect#0;E l ;<main><h1> </h1><button>read</button></main>" });
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<main><h1>${_text_mark($scope0_id, "#text/0", input.title, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</h1><button>read</button>${_el_mark($scope0_id, "#button/1")}</main>`);
	_script($scope0_id, "__tests__/tags/child.marko/effect#0");
	_scope($scope0_id, { input_title: input.title }, "__tests__/tags/child.marko", 0, { input_title: ["input.title"] }) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !_server_guard($scope0_reason, 0));
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({ "__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_on = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : input.on && child_default, { title: $global$1.title }, 1, 0, 0, $scope0_page || _write_guard($scope0_reason, 0), (2 | $uf__input_on) << 1, 0);
	_fill_global_subscribe("__tests__/template.marko/global/$global_title#0", $scope0_id, _client_guard($scope0_reason, 0));
	_filled_guard($scope0_reason, 0) && _unfilled_if((2 | $uf__input_on) << 1, 0) && _patch_write($scope0_id, "PatchWrite:input_on", input.on, 1);
	_scope($scope0_id, { input_on: (_unfilled_if($scope0_reason, 0) || _unfilled_if()) && input.on }, "__tests__/template.marko", 0, { input_on: ["input.on"] });
}, 1);
