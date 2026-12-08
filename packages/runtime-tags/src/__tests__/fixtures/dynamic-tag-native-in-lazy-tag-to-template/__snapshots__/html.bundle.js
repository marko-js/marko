// card.marko
var card_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div>");
	_dynamic_tag($scope0_id, "a", input.content, {}, 0, 0, _write_guard($scope0_reason, 0));
	_html("</div>");
	_write_if($scope0_reason, 0) && _scope($scope0_id, {});
});

// child.marko
var child_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let native = true;
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "a")}`);
	_dynamic_tag($scope0_id, "b", "a", {}, _content_resume("b0", () => {
		_scope_id();
		_scope_reason();
		_html("body");
	}, $scope0_id));
	_script($scope0_id, "b1");
	_scope($scope0_id, { c: native });
});

// template.marko
const $Child_withLoadAssets = withLoadAssets(() => child_default, "b", flush, "_b", [{
	type: "on-click",
	selector: ".load"
}]);
var template_default = _template("c", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let show = true;
	_html("<button class=load>load</button>");
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_html(`<span>eager</span>${_el_mark($scope1_id, "a")}`);
			_script($scope1_id, "c0");
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "a", 1, 1, 0, 0, 1);
	$Child_withLoadAssets({});
	_scope($scope0_id, { d: show });
}, 1);
