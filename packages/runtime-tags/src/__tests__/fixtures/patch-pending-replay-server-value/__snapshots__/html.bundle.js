// template.marko
const $setup = [[[
	"Tb",
	"a3",
	"",
	"a5"
]], ["a7"]];
_shells({
	a2: "a2;b%;<!><!><!>",
	a3: [[[["Pa", "a2"]]], ";b%;<!><!><!>"],
	a: [$setup, "; b%;<button>go</button><!><!>"],
	a1: "a1; D ;<a> </a>"
});
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	const params = $global$1.data.params;
	_html(`<button>go</button>${_el_mark($scope0_id, "a")}`);
	_try($scope0_id, "b", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", $global$1.data.items, (items) => {
			const $scope2_id = _scope_id();
			_for_of(items, (item) => {
				const $scope3_id = _scope_id();
				_html(`<a${_attr("href", `?q=${params.q.trim()}&i=${item}`, $scope3_id, "a")}>${_text_mark($scope3_id, "b", item, 1, 4, 0)}</a>${_el_mark($scope3_id, "a")}`);
				_unfilled_if() && _patch_write($scope3_id, "wd", item, 1);
				_unfilled_if() && _patch_subscribe($scope3_id, "a0", 0, 1);
				_scope($scope3_id, {
					d: _unfilled_if() && item,
					_: $scope0_page && _unfilled_if() && _scope_with_id($scope2_id)
				});
			}, 0, $scope2_id, "a", 1, 1, 1, 0, 0, "a1");
			_scope($scope2_id, {});
		}, 1, 0, 1);
		_fill_global_subscribe("a4", $scope1_id);
		_scope($scope1_id, { _: $scope0_page && _unfilled_if() && _scope_with_id($scope0_id) });
	}, () => {
		_scope_reason();
		_scope_id();
		_html("Loading");
	}, void 0, "a5");
	_fill_global_subscribe("a6", $scope0_id);
	_script($scope0_id, "a7");
	_unfilled_if() && _patch_write($scope0_id, "wd", params?.q, 1);
	_scope($scope0_id, { d: _unfilled_if() && params?.q });
}, 1);
