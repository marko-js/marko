// card.marko
var card_default = _template("__tests__/card.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div>");
	_dynamic_tag($scope0_id, "#text/0", input.content, {}, 0, 0, _write_guard($scope0_reason, 0));
	_html("</div>");
	_write_if($scope0_reason, 0) && _scope($scope0_id, {}, "__tests__/card.marko", 0);
});

// child.marko
var child_default = _template("__tests__/child.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let native = true;
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_dynamic_tag($scope0_id, "#text/1", native ? "a" : card_default, {}, _content_resume("__tests__/child.marko/content#1", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html("body");
	}, $scope0_id));
	_script($scope0_id, "__tests__/child.marko/effect#0");
	_scope($scope0_id, { native }, "__tests__/child.marko", 0, { native: "2:6" });
});

// template.marko
const $Child_withLoadAssets = withLoadAssets(() => child_default, "__tests__/child.marko", flush, "ready:__tests__/child.marko", [{
	type: "on-click",
	selector: ".load"
}]);
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let show = true;
	_html("<button class=load>load</button>");
	_if(() => {
		if (show) {
			const $scope1_id = _scope_id();
			_html(`<span>eager</span>${_el_mark($scope1_id, "#span/0")}`);
			_script($scope1_id, "__tests__/template.marko/effect#0");
			_scope($scope1_id, {}, "__tests__/template.marko", "4:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, 1, 0, 0, 1);
	$Child_withLoadAssets({});
	_scope($scope0_id, { show }, "__tests__/template.marko", 0, { show: "2:6" });
}, 1);
