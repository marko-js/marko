// tags/show-label.marko
const $template$2 = "<i> </i><u> </u>";
const $walks$2 = "D lD l";
function rendered$1(where, value) {
	console.log(where, value);
	return value;
}
const $setup$2 = [[], ["__tests__/tags/show-label.marko/effect#0"]];
_shells({ "__tests__/tags/show-label.marko": "__tests__/tags/show-label.marko !__tests__/tags/show-label.marko/effect#0;D lD ;<i> </i><u> </u>" });
var show_label_default = _template("__tests__/tags/show-label.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $global$2 = $global();
	_html(`<i>${_text_mark($scope0_id, "#text/0", rendered$1("created", $global$2.label), 1, 4, 0)}</i><u>${_text_mark($scope0_id, "#text/1", rendered$1("created brand", $global$2.brand), 1, 4, 0)}</u>`);
	_fill_global_subscribe("__tests__/tags/show-label.marko/global/$global_label#1", $scope0_id);
	_fill_global_subscribe("__tests__/tags/show-label.marko/global/$global_brand#2", $scope0_id);
	_script($scope0_id, "__tests__/tags/show-label.marko/effect#0");
	_scope($scope0_id, {}, "__tests__/tags/show-label.marko", 0);
});

// tags/holder.marko
const $template$1 = "<button></button><!><!>";
const $walks$1 = " b%c";
const $setup$1 = [[], ["__tests__/tags/holder.marko/effect#0"]];
_shells({ "__tests__/tags/holder.marko": "__tests__/tags/holder.marko !__tests__/tags/holder.marko/effect#0; b%;<button></button><!><!>" });
var holder_default = _template("__tests__/tags/holder.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let Tag = show_label_default;
	_html(`<button></button>${_el_mark($scope0_id, "#button/0")}`);
	_dynamic_tag($scope0_id, "#text/1", Tag, {}, 2, 0, 0, 1, 0, 0, 1);
	_script($scope0_id, "__tests__/tags/holder.marko/effect#0");
	_scope($scope0_id, {}, "__tests__/tags/holder.marko", 0);
});

// template.marko
const $template = "<button></button><!><!><!>";
const $walks = " b%b%c";
function rendered(where, value) {
	console.log(where, value);
	return value;
}
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0; b%b%;<button></button><!><!><!>",
	"__tests__/template.marko/shell#4": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&b`)($walks$1)};${/*@__PURE__*/ ((_w0) => `${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	let open = true;
	_html(`<button></button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_html(`<em>${_text_mark($scope1_id, "#text/0", rendered("document", $global$1.label), $scope0_page)}</em><b>${_text_mark($scope1_id, "#text/1", rendered("document brand", $global$1.brand), $scope0_page)}</b>`);
			_fill_global_subscribe("__tests__/template.marko/global/$global_label#3", $scope1_id, 1);
			_script($scope1_id, "__tests__/template.marko/effect#1", $scope0_page);
			_scope($scope1_id, {}, "__tests__/template.marko", "7:2");
			return 0;
		}
	}, $scope0_id, "#text/1");
	_if(() => {
		if (input.show) {
			const $scope2_id = _scope_id();
			const $childScope = _peek_scope_id($scope2_id, "#childScope/0", 0);
			holder_default({});
			_patch_child_end();
			_scope($scope2_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", "12:2");
			return 0;
		}
	}, $scope0_id, "#text/2", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#4"], $scope0_reason, 0);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/open#2", open);
	_scope($scope0_id, { open }, "__tests__/template.marko", 0, { open: "5:6" });
}, 1);
