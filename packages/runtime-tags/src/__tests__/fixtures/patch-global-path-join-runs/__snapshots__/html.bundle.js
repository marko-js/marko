// track.ts
function track(where, value) {
	console.log(where, value);
	return value;
}

// template.marko
_shells({ a: "a !a1; b%;<button>t</button><!><!>" });
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	let open = true;
	_html(`<button>t</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_html(`<p>${_text_mark($scope1_id, "a", track("p", $global$1.o.x), $scope0_page)}</p>`);
			_fill_global_subscribe("a0", $scope1_id, 1);
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "b", 1, 1, 0, 0, 1);
	_script($scope0_id, "a1");
	_patch_let($scope0_id, "a2", open);
	_scope($scope0_id, { c: open });
}, 1);
