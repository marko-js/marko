// tags/show-label.marko
function rendered$1(where, value) {
	console.log(where, value);
	return value;
}
_shells({ c: "c !c2;D lD ;<i> </i><u> </u>" });
var show_label_default = _template("c", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $global$2 = $global();
	_html(`<i>${_text_mark($scope0_id, "a", rendered$1("created", $global$2.label), 1, 4, 0)}</i><u>${_text_mark($scope0_id, "b", rendered$1("created brand", $global$2.brand), 1, 4, 0)}</u>`);
	_fill_global_subscribe("c1", $scope0_id);
	_fill_global_subscribe("c0", $scope0_id);
	_script($scope0_id, "c2");
	_scope($scope0_id, {});
});

// tags/holder.marko
const $template = "<button></button><!><!>";
const $walks = " b%c";
const $setup = [[], ["b0"]];
_shells({ b: "b !b0; b%;<button></button><!><!>" });
var holder_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let Tag = show_label_default;
	_html(`<button></button>${_el_mark($scope0_id, "a")}`);
	_dynamic_tag($scope0_id, "b", Tag, {}, 2, 0, 0, 1, 0, 0, 1);
	_script($scope0_id, "b0");
	_scope($scope0_id, {});
});

// template.marko
function rendered(where, value) {
	console.log(where, value);
	return value;
}
_shells({
	a: "a !a3; b%b%;<button></button><!><!><!>",
	a2: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&b`)($walks)};${/*@__PURE__*/ ((_w0) => `${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	let open = true;
	_html(`<button></button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_html(`<em>${_text_mark($scope1_id, "a", rendered("document", $global$1.label), $scope0_page)}</em><b>${_text_mark($scope1_id, "b", rendered("document brand", $global$1.brand), $scope0_page)}</b>`);
			_fill_global_subscribe("a1", $scope1_id, 1);
			_script($scope1_id, "a0", $scope0_page);
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "b");
	_if(() => {
		if (input.show) {
			const $scope2_id = _scope_id();
			const $childScope = _peek_scope_id($scope2_id, "a", 0);
			holder_default({});
			_patch_child_end();
			_scope($scope2_id, { a: _existing_scope($childScope) });
			return 0;
		}
	}, $scope0_id, "c", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a2"], $scope0_reason, 0);
	_script($scope0_id, "a3");
	_patch_let($scope0_id, "a4", open);
	_scope($scope0_id, { g: open });
}, 1);
