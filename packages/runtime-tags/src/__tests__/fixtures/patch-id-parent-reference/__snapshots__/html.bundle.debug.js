// template.marko
const $template = "<h2>Fields</h2><!><!>";
const $walks = " b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko; b%;<h2>Fields</h2><!><!>",
	"__tests__/template.marko_1*shell": "__tests__/template.marko_1*shell; D l ;<label> </label><input>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_items = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const headingId = _id("headingId");
	_html(`<h2${_attr("id", headingId, $scope0_id, "#h2/0", 0, 0)}>Fields</h2>`);
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		const uid = _id("uid");
		_html(`<label${_attr("for", uid, $scope1_id, "#label/0", 0, 0)}>${_text_mark($scope1_id, "#text/1", item.key, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</label><input${_attr("id", uid, $scope1_id, "#input/2", 0, 0)}${_attr("aria-describedby", headingId, $scope1_id, "#input/2", 0, 0)}>`);
		!_client_guard($scope0_reason, 0) && _unfilled_if() && _patch_write($scope0_id, "PatchWrite:headingId", headingId);
		_scope($scope1_id, {}, "__tests__/template.marko", "3:2");
	}, "key", $scope0_id, "#text/1", 1, 1, 1, 0, 0, "__tests__/template.marko_1*shell", $scope0_reason, 0);
	$ui__input_items && _patch_write($scope0_id, "PatchWrite:headingId", headingId, 1);
	_scope($scope0_id, { headingId: $ui__input_items && headingId }, "__tests__/template.marko", 0, { headingId: "1:5" });
}, 1);
