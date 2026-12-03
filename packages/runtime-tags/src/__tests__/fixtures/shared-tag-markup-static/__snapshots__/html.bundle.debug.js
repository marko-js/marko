// tags/sprites.marko
var sprites_default = _template("__tests__/tags/sprites.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $shared = _shared("__tests__/tags/sprites.marko_0_#shared#0/shared", () => {
		const $scope1_id = _scope_id();
		_html("<svg hidden><symbol id=dot viewBox=\"0 0 2 2\"><circle cx=1 cy=1 r=1></circle></symbol></svg>");
		_scope($scope1_id, {}, "__tests__/tags/sprites.marko", "1:2");
	}, 0, $scope0_id, "#shared/0");
	_html("<svg class=icon><use href=#dot></use></svg>");
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let show = false;
	sprites_default({});
	sprites_default({});
	_if(() => {
		if (show) {
			const $scope1_id = _scope_id();
			sprites_default({});
			_scope($scope1_id, {}, "__tests__/template.marko", "4:2");
			return 0;
		}
	}, $scope0_id, "#text/2", 1, 1, 0, 0, 1);
	_html(`<button>show</button>${_el_mark($scope0_id, "#button/3")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
