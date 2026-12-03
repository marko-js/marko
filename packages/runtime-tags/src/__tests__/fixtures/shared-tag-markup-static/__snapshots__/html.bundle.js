// tags/sprites.marko
var sprites_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_shared("b0", () => {
		const $scope1_id = _scope_id();
		_html("<svg hidden><symbol id=dot viewBox=\"0 0 2 2\"><circle cx=1 cy=1 r=1></circle></symbol></svg>");
		_scope($scope1_id, {});
	}, 0, $scope0_id, "a");
	_html("<svg class=icon><use href=#dot></use></svg>");
});

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	sprites_default({});
	sprites_default({});
	_if(() => {}, $scope0_id, "c", 1, 1, 0, 0, 1);
	_html(`<button>show</button>${_el_mark($scope0_id, "d")}`);
	_script($scope0_id, "a0");
	_scope($scope0_id, {});
}, 1);
