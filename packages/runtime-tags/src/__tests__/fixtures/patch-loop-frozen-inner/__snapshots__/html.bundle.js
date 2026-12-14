// template.marko
_shells({ a: "a !a0;D%b ;<main><!><button>+</button></main>" });
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let outer = ["a"];
	let inner = ["x"];
	_html("<main>");
	_for_of(outer, (o) => {
		const $scope1_id = _scope_id();
		_for_of(inner, (i) => {
			const $scope2_id = _scope_id();
			_html(`<div>${_text_mark($scope2_id, "a", o)}${_text_mark($scope2_id, "b", i, 2)}</div>`);
			_scope($scope2_id, {});
		}, 0, $scope1_id, "a", 1, 1, 0, 0, 1);
		_scope($scope1_id, { c: o });
	}, 0, $scope0_id, "a");
	_html(`<button>+</button>${_el_mark($scope0_id, "b")}</main>`);
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", outer);
	_patch_let($scope0_id, "a2", inner);
	_scope($scope0_id, {
		c: outer,
		d: inner
	});
}, 1);
