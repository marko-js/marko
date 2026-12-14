// template.marko
_shells({
	a: "a !a1;D%b ;<main><!><button>+</button></main>",
	a0: "a0 a3; ;<ul></ul>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let items = ["a"];
	_html("<main>");
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_html("<ul>");
			_for_of(items, (item) => {
				const $scope2_id = _scope_id();
				_html(`<li>${_text_mark($scope2_id, "a", item)}</li>`);
				_scope($scope2_id, {});
			}, 0, $scope1_id, "a", 1, 1, 1, "</ul>", 1);
			_scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a0"], $scope0_reason, 0);
	_html(`<button>+</button>${_el_mark($scope0_id, "b")}</main>`);
	_script($scope0_id, "a1");
	_patch_let($scope0_id, "a2", items);
	_scope($scope0_id, { f: items });
}, 1);
