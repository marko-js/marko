// template.marko
const $template = "<button>go</button><!><!>";
const $walks = " b%c";
const $setup = [[[
	"PatchTryBody:#text/1",
	"__tests__/template.marko/shell#3",
	"",
	"__tests__/template.marko/content#1"
]], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko/shell#5": "__tests__/template.marko/shell#5;b%;<!><!><!>",
	"__tests__/template.marko/shell#3": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko/shell#5"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko": [$setup, "; b%;<button>go</button><!><!>"],
	"__tests__/template.marko/shell#6": "__tests__/template.marko/shell#6; D ;<a> </a>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	const params = $global$1.data.params;
	_html(`<button>go</button>${_el_mark($scope0_id, "#button/0")}`);
	_try($scope0_id, "#text/1", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", $global$1.data.items, (items) => {
			const $scope2_id = _scope_id();
			_for_of(items, (item) => {
				const $scope3_id = _scope_id();
				_html(`<a${_attr("href", `?q=${params.q.trim()}&i=${item}`, $scope3_id, "#a/0")}>${_text_mark($scope3_id, "#text/1", item, 1, 4, 0)}</a>${_el_mark($scope3_id, "#a/0")}`);
				_unfilled_if() && _patch_write($scope3_id, "PatchWrite:item", item, 1);
				_unfilled_if() && _patch_subscribe($scope3_id, "__tests__/template.marko/subscribe/params_q#7", 0, 1);
				_scope($scope3_id, {
					item: _unfilled_if() && item,
					_: $scope0_page && _unfilled_if() && _scope_with_id($scope2_id)
				}, "__tests__/template.marko", "5:6", { item: "5:10" });
			}, 0, $scope2_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#6");
			_scope($scope2_id, {}, "__tests__/template.marko", "4:4");
		}, 1, 0, 1);
		_fill_global_subscribe("__tests__/template.marko/global/$global_data#4", $scope1_id);
		_scope($scope1_id, { _: $scope0_page && _unfilled_if() && _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:2");
	}, () => {
		_scope_reason();
		const $scope4_id = _scope_id();
		_html("Loading");
	}, void 0, "__tests__/template.marko/content#1");
	_fill_global_subscribe("__tests__/template.marko/global/$global_data#2", $scope0_id);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_unfilled_if() && _patch_write($scope0_id, "PatchWrite:params_q", params?.q, 1);
	_scope($scope0_id, { params_q: _unfilled_if() && params?.q }, "__tests__/template.marko", 0, { params_q: ["params.q", "1:8"] });
}, 1);
